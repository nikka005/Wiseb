import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function UpdateBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="mt-6 bg-[#f1f1ee] rounded-2xl px-5 py-4 flex items-center gap-4 relative">
      <div aria-hidden className="shrink-0">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="18" fill="#9fe870" />
          <path d="M12 22 L16 18 L20 22 L28 14" stroke="#163300" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="28" cy="14" r="2.5" fill="#163300" />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-[14px] text-[#163300]">
          We've updated how Wise looks and works.
        </p>
        <button className="text-[14px] font-semibold text-[#163300] underline underline-offset-2 hover:no-underline">
          Find out more
        </button>
      </div>
      <button
        onClick={() => setOpen(false)}
        className="w-7 h-7 rounded-full hover:bg-[#e7e7e3] flex items-center justify-center transition-colors"
      >
        <X className="w-4 h-4 text-[#3e4242]" />
      </button>
    </div>
  );
}
