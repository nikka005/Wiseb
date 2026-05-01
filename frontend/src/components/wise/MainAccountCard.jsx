import React from 'react';
import { ChevronRight, Building2 } from 'lucide-react';
import { userData, currencies } from '../../mock';
import { formatMoney } from '../../lib/wiseUtils';

// Inline circular flag (uses circle-flags CDN)
const FlagCircle = ({ code }) => {
  const map = { EUR: 'eu', GBP: 'gb', AUD: 'au', USD: 'us', INR: 'in', CAD: 'ca' };
  const cc = map[code] || 'xx';
  return (
    <img
      src={`https://hatscripts.github.io/circle-flags/flags/${cc}.svg`}
      alt={code}
      className="w-6 h-6 rounded-full object-cover"
      loading="lazy"
    />
  );
};

export default function MainAccountCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#eaeaea] hover:shadow-md transition-shadow cursor-pointer">
      {/* Card preview banner */}
      <div className="relative">
        <div
          className="h-[88px] mx-5 mt-5 rounded-t-xl flex items-start justify-between p-4"
          style={{
            background: 'linear-gradient(135deg, #6b3fa0 0%, #5b3a8e 35%, #2d57b5 75%, #1d4cd6 100%)'
          }}
        >
          <button className="flex items-center gap-1 text-white text-[13px] font-medium">
            Your card
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
            <path d="M3 4 L13 4 L9 11 L13 11 L6 22 L9 13 L4 13 Z" />
          </svg>
        </div>
        {/* curved bottom illusion */}
        <div className="absolute -bottom-3 left-5 right-5 h-3 bg-white" style={{ borderTopLeftRadius: 18, borderTopRightRadius: 18 }} />
      </div>

      <div className="p-5 pt-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[22px] font-bold text-[#163300] tracking-tight">Main account</h3>
            <p className="text-[14px] text-[#6f6f6f] mt-1">
              ${userData.totalBalance.toFixed(2)} • 7 currencies
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#163300] mt-1" />
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3 mt-5">
          {currencies.map((c) => (
            <button key={c.code} className="flex items-center justify-between hover:bg-[#f7f7f5] rounded-lg px-1 py-1 transition-colors">
              <div className="flex items-center gap-3">
                <FlagCircle code={c.code} />
                <span className="text-[15px] text-[#163300] font-medium">
                  {formatMoney(c.amount, c.code)}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6f6f6f]" />
            </button>
          ))}
        </div>

        <button className="mt-5 inline-flex items-center gap-2 bg-[#f1f1ee] hover:bg-[#e7e7e3] rounded-full px-3.5 py-2 text-[13px] font-medium text-[#163300] transition-colors">
          <Building2 className="w-4 h-4" strokeWidth={1.8} />
          Account details
        </button>
      </div>
    </div>
  );
}
