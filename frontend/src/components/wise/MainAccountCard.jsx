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
      className="w-7 h-7 rounded-full object-cover"
      loading="lazy"
    />
  );
};

// Wise small flag/arrow mark used on the card top-right
const WiseMark = ({ size = 22, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Two stylized triangular ribbons forming the wise arrow mark */}
    <path d="M3 6 L18 6 L11 14 L20 14 L6 24 L13 16 L4 16 Z" fill={color} />
  </svg>
);

export default function MainAccountCard() {
  return (
    <div className="bg-white rounded-2xl border border-[#eaeaea] hover:shadow-md transition-shadow overflow-hidden">
      {/* Card preview banner with curved bottom (notch) */}
      <div className="relative px-5 pt-5">
        <div className="relative">
          {/* The card itself - rounded, gradient, geometric pattern */}
          <div
            className="relative h-[110px] rounded-[14px] overflow-hidden"
            style={{
              background:
                'linear-gradient(110deg, #6b3fa0 0%, #6f3aaa 28%, #5634b1 50%, #2a52c7 78%, #1d4fdc 100%)'
            }}
          >
            {/* Geometric triangular pattern overlay (right side) */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 110"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="hex1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.10" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="hex2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0.03" />
                </linearGradient>
              </defs>
              {/* Triangular/diamond facets on right side */}
              <polygon points="240,0 400,0 400,55 320,30" fill="url(#hex2)" />
              <polygon points="320,30 400,55 400,110 360,110" fill="url(#hex1)" />
              <polygon points="240,0 320,30 280,110 200,110" fill="url(#hex1)" opacity="0.6" />
              <polygon points="280,110 320,60 360,110" fill="url(#hex2)" opacity="0.5" />
              {/* subtle noise/grain */}
              <polygon points="0,80 80,60 120,110 0,110" fill="#ffffff" opacity="0.04" />
              <polygon points="20,0 120,0 80,40 0,30" fill="#ffffff" opacity="0.05" />
            </svg>

            {/* Top row: Your card + wise mark */}
            <div className="relative flex items-start justify-between p-4">
              <button className="flex items-center gap-1 text-white text-[14px] font-medium hover:opacity-90 transition-opacity">
                Your card
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <WiseMark size={22} />
            </div>
          </div>

          {/* Curved notch under the card - SVG mask creating tabs at bottom */}
          <svg
            className="absolute -bottom-[1px] left-0 w-full"
            height="22"
            viewBox="0 0 400 22"
            preserveAspectRatio="none"
          >
            {/* This creates the wavy notch transitioning into white body */}
            <path
              d="M0,0 L0,22 L400,22 L400,0 C380,0 370,18 350,18 C330,18 320,0 300,0 L100,0 C80,0 70,18 50,18 C30,18 20,0 0,0 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pb-5 pt-1">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[24px] font-bold text-[#163300] tracking-tight">Main account</h3>
            <p className="text-[14px] text-[#6f6f6f] mt-1">
              ${userData.totalBalance.toFixed(2)} • 7 currencies
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#163300] mt-2" />
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-5">
          {currencies.map((c) => (
            <button
              key={c.code}
              className="flex items-center justify-between hover:bg-[#f7f7f5] rounded-lg px-1 py-1 transition-colors"
            >
              <div className="flex items-center gap-3">
                <FlagCircle code={c.code} />
                <span className="text-[16px] text-[#163300] font-medium">
                  {formatMoney(c.amount, c.code)}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6f6f6f]" />
            </button>
          ))}
        </div>

        <button className="mt-6 inline-flex items-center gap-2 bg-[#f1f1ee] hover:bg-[#e7e7e3] rounded-full px-3.5 py-2 text-[13px] font-medium text-[#163300] transition-colors">
          <Building2 className="w-4 h-4" strokeWidth={1.8} />
          Account details
        </button>
      </div>
    </div>
  );
}
