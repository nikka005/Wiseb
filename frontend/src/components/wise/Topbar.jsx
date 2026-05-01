import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useData } from '../../lib/dataContext';

export default function Topbar() {
  const { settings } = useData();
  const initials = settings?.initials || 'RL';
  const name = settings?.company_name || 'Rnock Digital LLC';
  const earnAmount = settings?.earn_amount ?? 75;
  const earnSym = (settings?.earn_currency === 'GBP' && '£') || (settings?.earn_currency === 'USD' && '$') || (settings?.earn_currency === 'EUR' && '€') || '£';

  return (
    <div className="flex items-center justify-end gap-3 px-8 py-4">
      <button className="flex items-center gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] font-semibold text-sm rounded-full px-4 py-2 transition-colors">
        <span>Earn {earnSym}{earnAmount}</span>
      </button>
      <button className="flex items-center gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] font-semibold text-sm rounded-full px-4 py-2 transition-colors">
        <span>Open</span>
        <span className="text-base leading-none">+</span>
      </button>
      <button className="flex items-center gap-3 hover:bg-[#f4f4f2] rounded-full px-2 py-1.5 transition-colors">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-[#163300] text-white flex items-center justify-center text-sm font-semibold">
            {initials}
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#ff5b5b] border-2 border-white" />
        </div>
        <span className="text-[#163300] font-semibold text-sm">{name}</span>
        <ChevronRight className="w-4 h-4 text-[#3e4242]" />
      </button>
    </div>
  );
}
