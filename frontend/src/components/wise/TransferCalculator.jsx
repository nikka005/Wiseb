import React, { useMemo, useState } from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { exchangeChart } from '../../mock';

export default function TransferCalculator() {
  const [from, setFrom] = useState({ code: 'CAD', amount: 1225 });
  const [to] = useState({ code: 'INR' });
  const rate = 69.3362;
  const fee = 13.06;
  const converted = useMemo(() => (from.amount * rate).toFixed(2), [from.amount]);

  // Build SVG path for chart
  const w = 460;
  const h = 180;
  const padding = { l: 10, r: 10, t: 20, b: 20 };
  const chart = exchangeChart;
  const min = Math.min(...chart.map((d) => d.rate));
  const max = Math.max(...chart.map((d) => d.rate));
  const span = max - min || 1;
  const innerW = w - padding.l - padding.r;
  const innerH = h - padding.t - padding.b;
  const points = chart.map((d, i) => {
    const x = padding.l + (i / (chart.length - 1)) * innerW;
    const y = padding.t + (1 - (d.rate - min) / span) * innerH;
    return [x, y];
  });
  const path = points.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ');

  // Tooltip pinned to 15 Apr 2026
  const tooltipIndex = chart.findIndex((d) => d.date === '15 Apr 2026');
  const tooltipPt = points[tooltipIndex] || points[0];

  const yLabels = [max, (min + max) / 2, min].map((v) => v.toFixed(2));

  const FlagCircle = ({ code }) => {
    const map = { CAD: 'ca', INR: 'in' };
    return (
      <img
        src={`https://hatscripts.github.io/circle-flags/flags/${map[code]}.svg`}
        alt={code}
        className="w-5 h-5 rounded-full"
      />
    );
  };

  return (
    <div className="mt-8 sm:mt-10">
      <h2 className="text-[20px] sm:text-[22px] font-bold text-[#163300] tracking-tight mb-3">Transfer calculator</h2>
      <div className="bg-white border border-[#eaeaea] rounded-2xl p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Chart side */}
          <div>
            <p className="text-[15px] text-[#163300] font-semibold mb-2">
              1 {from.code} = {rate.toFixed(4)} {to.code}
            </p>
            <div className="relative">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
                {/* gridline */}
                <line x1={padding.l} y1={h - padding.b} x2={w - padding.r} y2={h - padding.b} stroke="#eaeaea" strokeDasharray="3 3" />
                <path d={path} fill="none" stroke="#163300" strokeWidth="2" />
                {/* tooltip dot */}
                <circle cx={tooltipPt[0]} cy={tooltipPt[1]} r="4" fill="#163300" />
                {/* tooltip box */}
                <g transform={`translate(${tooltipPt[0] - 50}, ${tooltipPt[1] - 50})`}>
                  <rect width="100" height="38" rx="6" fill="white" stroke="#eaeaea" />
                  <text x="50" y="15" textAnchor="middle" fontSize="10" fill="#6f6f6f">15 Apr 2026</text>
                  <text x="50" y="30" textAnchor="middle" fontSize="11" fontWeight="600" fill="#163300">67.6803 INR</text>
                </g>
              </svg>
              {/* y-axis labels */}
              <div className="absolute right-0 top-0 h-full flex flex-col justify-between text-[11px] text-[#6f6f6f] py-1 pointer-events-none">
                <span>{yLabels[0]}</span>
                <span>{yLabels[1]}</span>
                <span>{yLabels[2]}</span>
              </div>
            </div>
            <div className="flex justify-between text-[12px] text-[#6f6f6f] mt-1 px-1">
              <span>30 Mar 2026</span>
              <span>29 Apr 2026</span>
            </div>
            <button className="mt-4 inline-flex items-center gap-2 bg-[#f1f1ee] hover:bg-[#e7e7e3] rounded-full px-3.5 py-2 text-[13px] font-medium text-[#163300] transition-colors">
              <Bell className="w-4 h-4" strokeWidth={1.8} />
              Get exchange rate updates
            </button>
          </div>

          {/* Inputs side */}
          <div className="flex flex-col">
            <div className="border border-[#e6e6e2] rounded-xl px-4 py-3 flex items-center justify-between">
              <input
                type="text"
                value={from.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                onChange={(e) => {
                  const v = parseFloat(e.target.value.replace(/,/g, '')) || 0;
                  setFrom({ ...from, amount: v });
                }}
                className="w-full text-[20px] font-semibold text-[#163300] outline-none bg-transparent"
              />
              <button className="flex items-center gap-2 ml-2 shrink-0">
                <FlagCircle code={from.code} />
                <span className="font-semibold text-[#163300]">{from.code}</span>
                <ChevronDown className="w-4 h-4 text-[#3e4242]" />
              </button>
            </div>
            <div className="flex justify-center my-1">
              <div className="w-8 h-8 rounded-full bg-white border border-[#e6e6e2] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 5l4-3 4 3M3 9l4 3 4-3" stroke="#163300" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </div>
            </div>
            <div className="border border-[#e6e6e2] rounded-xl px-4 py-3 flex items-center justify-between">
              <input
                type="text"
                value={Number(converted).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                readOnly
                className="w-full text-[20px] font-semibold text-[#163300] outline-none bg-transparent"
              />
              <button className="flex items-center gap-2 ml-2 shrink-0">
                <FlagCircle code={to.code} />
                <span className="font-semibold text-[#163300]">{to.code}</span>
                <ChevronDown className="w-4 h-4 text-[#3e4242]" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="border border-[#e6e6e2] rounded-xl p-3">
                <p className="text-[12px] text-[#6f6f6f]">Includes fees ⓘ</p>
                <p className="text-[15px] font-semibold text-[#163300] mt-1">{fee.toFixed(2)} {from.code}</p>
              </div>
              <div className="border border-[#e6e6e2] rounded-xl p-3">
                <p className="text-[12px] text-[#6f6f6f]">Should arrive</p>
                <p className="text-[15px] font-semibold text-[#163300] mt-1">in seconds</p>
              </div>
            </div>

            <button className="mt-4 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] font-semibold rounded-xl py-3 transition-colors">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
