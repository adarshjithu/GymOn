"use client";

import React, { useState } from "react";
import { Share2, Check, Copy, MessageCircle } from "lucide-react";

interface BlogShareButtonsProps {
  title: string;
  url: string;
}

export default function BlogShareButtons({ title, url }: BlogShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent(`${title} - Read more on GYMON: ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  const shareOnTwitter = () => {
    const text = encodeURIComponent(title);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`, "_blank");
  };

  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");
  };

  return (
    <div className="flex flex-wrap items-center gap-2 py-4 border-y border-slate-800/80 my-8">
      <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 mr-2">
        <Share2 className="w-3.5 h-3.5 text-[#00b4d8]" />
        <span>Share article:</span>
      </div>

      {/* WhatsApp */}
      <button
        onClick={shareOnWhatsApp}
        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-colors flex items-center space-x-1 cursor-pointer"
        title="Share on WhatsApp"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </button>

      {/* X / Twitter */}
      <button
        onClick={shareOnTwitter}
        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors cursor-pointer"
        title="Share on X"
      >
        <span>X / Twitter</span>
      </button>

      {/* LinkedIn */}
      <button
        onClick={shareOnLinkedIn}
        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#0A66C2]/10 text-[#70b5f9] hover:bg-[#0A66C2]/20 border border-[#0A66C2]/30 transition-colors cursor-pointer"
        title="Share on LinkedIn"
      >
        <span>LinkedIn</span>
      </button>

      {/* Copy Link */}
      <button
        onClick={handleCopy}
        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center space-x-1 cursor-pointer ${
          copied
            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
            : "bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
        }`}
        title="Copy article link"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? "Link Copied!" : "Copy Link"}</span>
      </button>
    </div>
  );
}

