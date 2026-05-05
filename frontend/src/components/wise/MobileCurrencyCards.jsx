import React from 'react';
import { useData } from '../../lib/dataContext';
import { formatMoney } from '../../lib/wiseUtils';

const FlagCircle = ({ code, size = 44 }) => {
  const map = {
    EUR: 'eu', GBP: 'gb', AUD: 'au', USD: 'us', INR: 'in', CAD: 'ca',
    JPY: 'jp', CHF: 'ch', CNY: 'cn', NZD: 'nz', SGD: 'sg', HKD: 'hk',
    SEK: 'se', NOK: 'no', DKK: 'dk', PLN: 'pl', TRY: 'tr', BRL: 'br',
    ZAR: 'za', MXN: 'mx', AED: 'ae', SAR: 'sa', KRW: 'kr', THB: 'th',
  };
  const cc = map[code] || 'xx';
  return (
    <img
      src={`https://hatscripts.github.io/circle-flags/flags/${cc}.svg`}
      alt={code}
      style={{ width: size, height: size }}
      className="rounded-full object-cover bg-[#eee]"
      loading="lazy"
    />
  );
};

const CURRENCY_NAMES = {
  EUR: 'Euro',
  GBP: 'British Pound',
  USD: 'US Dollar',
  AUD: 'Australian Dollar',
  INR: 'Indian Rupee',
  CAD: 'Canadian Dollar',
  JPY: 'Japanese Yen',
  CHF: 'Swiss Franc',
};

export default function MobileCurrencyCards() {
  const { currencies } = useData();
  const items = currencies || [];

  return (
    <div
      className="-mx-4 px-4 flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-2"
      data-testid="mobile-currency-cards"
    >
      {items.map((c) => (
        <button
          key={c.id}
          data-testid={`currency-card-${c.code}`}
          className="shrink-0 w-[160px] bg-[#f3f3ee] hover:bg-[#ececdf] active:bg-[#e3e3d6] rounded-2xl p-4 flex flex-col text-left transition-colors"
        >
          <FlagCircle code={c.code} />
          <div className="mt-10">
            <p className="text-[22px] font-bold text-[#163300] leading-none">
              {Number(c.amount).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p className="text-[13px] text-[#6f6f6f] mt-1">
              {CURRENCY_NAMES[c.code] || c.code}
            </p>
          </div>
        </button>
      ))}
      <button
        data-testid="currency-card-add"
        className="shrink-0 w-[160px] bg-[#f3f3ee] hover:bg-[#ececdf] rounded-2xl flex flex-col items-center justify-center text-[#163300] font-semibold transition-colors"
      >
        <span className="text-3xl leading-none mb-1">+</span>
        <span className="text-sm">Open balance</span>
      </button>
    </div>
  );
}

// Suppress unused import warning – formatMoney is reserved for future
void formatMoney;
