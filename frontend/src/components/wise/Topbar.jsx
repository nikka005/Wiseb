import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useData } from '../../lib/dataContext';
import InstallPWA from './InstallPWA';

export default function Topbar() {
  const { settings } = useData();
  const initials = settings?.initials || 'RL';
  const name = settings?.company_name || 'Rnock Digital LLC';
  const earnAmount = settings?.earn_amount ?? 75;
  const earnSym =
    (settings?.earn_currency === 'GBP' && '£') ||
    (settings?.earn_currency === 'USD' && '$') ||
    (settings?.earn_currency === 'EUR' && '€') ||
    '£';

  return (
    <div className="flex items-center justify-end gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex-wrap">
      <div className="hidden lg:inline-flex"><InstallPWA variant="pill" /></div>
      <button className="flex items-center gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] font-semibold text-xs sm:text-sm rounded-full px-3 sm:px-4 py-2 transition-colors whitespace-nowrap">
        <span>Earn {earnSym}{earnAmount}</span>
      </button>
      <button className="flex items-center gap-1.5 sm:gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] font-semibold text-xs sm:text-sm rounded-full px-3 sm:px-4 py-2 transition-colors whitespace-nowrap">
        <span>Open</span>
        <span className="text-base leading-none">+</span>
      </button>
      <button className="flex items-center gap-2 sm:gap-3 hover:bg-[#f4f4f2] rounded-full px-1.5 sm:px-2 py-1 sm:py-1.5 transition-colors max-w-full">
        <div className="relative shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#163300] text-white flex items-center justify-center text-xs sm:text-sm font-semibold">
            {initials}
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5b5b] border-2 border-white" />
        </div>
        <span className="hidden md:inline text-[#163300] font-semibold text-sm truncate max-w-[200px]">
          {name}
        </span>
        <ChevronRight className="hidden md:inline w-4 h-4 text-[#3e4242]" />
      </button>
    </div>
  );
}
