import React from 'react';
import { Plus } from 'lucide-react';

export default function DoMoreCard() {
  return (
    <div className="bg-[#f1f1ee] rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[200px] sm:min-h-[260px] hover:bg-[#eaeae6] transition-colors cursor-pointer">
      <h3 className="text-[22px] font-bold text-[#163300] tracking-tight">Do more with your money</h3>
      <p className="text-[14px] text-[#3e4242] mt-1.5 max-w-[320px]">
        Manage it, share it with others, and earn a return.
      </p>
      <button className="mt-5 w-12 h-12 rounded-full bg-[#9fe870] hover:bg-[#8fd862] flex items-center justify-center transition-colors shadow-sm">
        <Plus className="w-5 h-5 text-[#163300]" strokeWidth={2.5} />
      </button>
    </div>
  );
}
