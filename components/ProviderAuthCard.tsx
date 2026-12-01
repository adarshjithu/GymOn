"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
  KeyRound,
} from "lucide-react";
import {
  registerProvider,
  loginProvider,
  sendProviderOtp,
  verifyProviderOtp,
} from "@/app/api/client/providerApi";

interface ProviderAuthCardProps {
  initialMode?: "register" | "login";
  hideLoginHeading?: boolean;
  onSuccess?: (provider: any) => void;
}

export default function ProviderAuthCard({
  initialMode = "register",
  hideLoginHeading = false,
  onSuccess,
}: ProviderAuthCardProps) {
  const [mode, setMode] = useState<"register" | "login">(initialMode);

  // Register form state (Name, Email, Phone, Password)
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  // OTP verification state
  const [otpStep, setOtpStep] = useState<"form" | "otp" | "success">("form");
  const [otpCode, setOtpCode] = useState(["", "", "", "", "", ""]);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Status & error states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any>(null);

  // Switch between tabs
  const handleTabChange = (newMode: "register" | "login") => {
    setMode(newMode);
    setErrorMessage(null);
    setOtpStep("form");
    setSuccessData(null);
  };

  // ----------------------------------------------------
  // REGISTER FLOW
  // ----------------------------------------------------
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!registerName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!registerEmail.trim() || !/^\S+@\S+\.\S+$/.test(registerEmail.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    const cleanPhone = registerPhone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!registerPassword || registerPassword.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    try {
      setIsLoading(true);
      // Call empty stub to initiate OTP
      await sendProviderOtp(registerEmail.trim(), registerPhone.trim());
      setOtpStep("otp");
      startResendTimer();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to initiate verification.");
    } finally {
      setIsLoading(false);
    }
  };

  const startResendTimer = () => {
    setResendCooldown(30);
    const interval = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    try {
      setIsLoading(true);
      await sendProviderOtp(registerEmail.trim(), registerPhone.trim());
      startResendTimer();
      setErrorMessage(null);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to resend code.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpBoxChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste of whole OTP
      const pasted = value.slice(0, 6).split("");
      const updated = [...otpCode];
      pasted.forEach((char, i) => {
        if (i < 6) updated[i] = char;
      });
      setOtpCode(updated);
      const nextInput = document.getElementById(`otp-input-5`);
      if (nextInput) nextInput.focus();
      return;
    }

    const updated = [...otpCode];
    updated[index] = value;
    setOtpCode(updated);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpCode[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerifyOtpAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const fullOtp = otpCode.join("").trim();
    if (!fullOtp) {
      setErrorMessage("Please enter an OTP (Test mode: any numbers accepted).");
      return;
    }

    try {
      setIsLoading(true);
      // Verify OTP (accepts any OTP code)
      await verifyProviderOtp(registerEmail.trim(), fullOtp);

      // Complete registration via API
      const res = await registerProvider({
        name: registerName.trim(),
        email: registerEmail.trim(),
        phone: registerPhone.trim(),
        password: registerPassword,
      });

      const provider = res?.data || res;
      setSuccessData(provider);
      setOtpStep("success");
      if (onSuccess) {
        onSuccess(provider);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to complete registration.");
    } finally {
      setIsLoading(false);
    }
  };

  // ----------------------------------------------------
  // LOGIN FLOW
  // ----------------------------------------------------
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!loginIdentifier.trim() || !loginPassword) {
      setErrorMessage("Please enter both email/phone and your password.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await loginProvider({
        email: loginIdentifier.trim(),
        password: loginPassword,
      });

      const provider = res?.data || res;
      setSuccessData(provider);
      if (onSuccess) {
        onSuccess(provider);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Invalid email or password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden max-w-xl mx-auto transition-all">
      {/* Top Tab Bar: Login vs Create Account */}
      <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/70 p-1.5 gap-1.5">
        <button
          type="button"
          onClick={() => handleTabChange("login")}
          className={`py-3 px-4 text-xs sm:text-sm font-extrabold rounded-2xl transition-all cursor-pointer flex items-center justify-center ${
            mode === "login"
              ? "bg-white text-slate-900 shadow-sm border border-slate-200/80"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <span>Partner Login</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("register")}
          className={`py-3 px-4 text-xs sm:text-sm font-extrabold rounded-2xl transition-all cursor-pointer flex items-center justify-center ${
            mode === "register"
              ? "bg-white text-slate-900 shadow-sm border border-slate-200/80"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <span>Create Account</span>
        </button>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Error Notification */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* ==================================================== */}
        {/* REGISTER MODE */}
        {/* ==================================================== */}
        {mode === "register" && (
          <>
            {/* STEP 1: Registration Form */}
            {otpStep === "form" && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Create Gym Partner Account
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Sign up to list your gym, manage day pass entries, and view customer leads.
                  </p>
                </div>

                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  {/* Name Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="email"
                        required
                        placeholder="partner@gymname.com"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        placeholder="9876543210"
                        value={registerPhone}
                        onChange={(e) => setRegisterPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Password
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type={showRegisterPassword ? "text" : "password"}
                        required
                        placeholder="At least 6 characters"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                        className="absolute right-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showRegisterPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit to Step 2 */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#00b4d8] hover:bg-[#0096b4] disabled:opacity-70 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-[#00b4d8]/25 transition flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <span>{isLoading ? "Preparing..." : "Continue to Verification"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-xs text-slate-500 pt-1">
                    Already have a partner account?{" "}
                    <button
                      type="button"
                      onClick={() => handleTabChange("login")}
                      className="text-[#00b4d8] font-bold hover:underline cursor-pointer"
                    >
                      Partner Login
                    </button>
                  </p>
                </form>
              </div>
            )}

            {/* STEP 2: OTP Verification */}
            {otpStep === "otp" && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-14 h-14 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] mx-auto flex items-center justify-center">
                    <KeyRound className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Verify Your Contact Info
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                    We sent an OTP verification code for <strong className="text-slate-800">{registerEmail}</strong>.
                  </p>
                  <div className="inline-block bg-amber-50 text-amber-800 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-200">
                    Test Mode: Enter any 6-digit OTP code to verify
                  </div>
                </div>

                <form onSubmit={handleVerifyOtpAndRegister} className="space-y-6">
                  {/* 6 Digit Inputs */}
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    {otpCode.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`otp-input-${idx}`}
                        type="text"
                        maxLength={6}
                        value={digit}
                        onChange={(e) => handleOtpBoxChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-black text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent bg-slate-50 transition"
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#00b4d8] hover:bg-[#0096b4] disabled:opacity-70 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-[#00b4d8]/25 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isLoading ? "Verifying..." : "Verify & Complete Registration"}</span>
                    <ShieldCheck className="w-4 h-4" />
                  </button>

                  {/* Resend & Back controls */}
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pt-1">
                    <button
                      type="button"
                      onClick={() => setOtpStep("form")}
                      className="hover:text-slate-800 underline cursor-pointer"
                    >
                      ← Edit details
                    </button>

                    <button
                      type="button"
                      disabled={resendCooldown > 0 || isLoading}
                      onClick={handleResendOtp}
                      className="text-[#00b4d8] hover:underline disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : "Resend OTP"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* STEP 3: Registration Success */}
            {otpStep === "success" && (
              <div className="text-center py-6 space-y-5 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-200 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900">
                    Registration Successful!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                    Welcome <strong className="text-slate-800">{successData?.name || registerName}</strong>! Your gym partner account is now active.
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Account:</span>
                    <span className="font-bold text-slate-800">{registerEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contact:</span>
                    <span className="font-bold text-slate-800">{registerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Role:</span>
                    <span className="font-bold text-[#00b4d8] uppercase">Gym Partner</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href="http://localhost:5173"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <span>Open Partner Portal Dashboard</span>
                    <ExternalLink className="w-4 h-4 text-[#00b4d8]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleTabChange("login")}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                  >
                    Switch to Partner Login
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ==================================================== */}
        {/* LOGIN MODE */}
        {/* ==================================================== */}
        {mode === "login" && (
          <>
            {!successData ? (
              <div className="space-y-5">
                {!hideLoginHeading && (
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Partner Portal Sign In
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Enter your partner credentials to manage your gym listing and day pass entries.
                    </p>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Email / Phone Field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address or Phone
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="partner@gymname.com or 9876543210"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Password
                      </label>
                    </div>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type={showLoginPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#00b4d8] hover:bg-[#0096b4] disabled:opacity-70 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-[#00b4d8]/25 transition flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <span>{isLoading ? "Signing in..." : "Login to Partner Dashboard"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-xs text-slate-500 pt-1">
                    New gym partner?{" "}
                    <button
                      type="button"
                      onClick={() => handleTabChange("register")}
                      className="text-[#00b4d8] font-bold hover:underline cursor-pointer"
                    >
                      Create Partner Account
                    </button>
                  </p>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 space-y-5 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-200 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900">
                    Welcome Back!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                    Successfully authenticated as <strong className="text-slate-800">{successData?.name || loginIdentifier}</strong>.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href="http://localhost:5173"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <span>Open Partner Portal Dashboard</span>
                    <ExternalLink className="w-4 h-4 text-[#00b4d8]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSuccessData(null)}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                  >
                    Log out / Sign in with another account
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

