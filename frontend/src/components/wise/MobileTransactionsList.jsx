import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, RefreshCw, Plus } from 'lucide-react';
import { useData } from '../../lib/dataContext';
import { formatMoney } from '../../lib/wiseUtils';

const TxIcon = ({ t }) => {
  if (t.detail?.toLowerCase().includes('added') || t.party?.toLowerCase().includes('balance')) {
    return (
      <div className="w-11 h-11 rounded-full bg-[#f1f1ee] flex items-center justify-center">
        <Plus className="w-5 h-5 text-[#3e4242]" strokeWidth={1.8} />
      </div>
    );
  }
  if (t.type === 'converted') {
    return (
      <div className="w-11 h-11 rounded-full bg-[#f1f1ee] flex items-center justify-center">
        <RefreshCw className="w-5 h-5 text-[#3e4242]" strokeWidth={1.8} />
      </div>
    );
  }
  if (t.type === 'sent') {
    return (
      <div className="w-11 h-11 rounded-full bg-[#f1f1ee] flex items-center justify-center">
        <ArrowUp className="w-5 h-5 text-[#3e4242]" strokeWidth={1.8} />
      </div>
    );
  }
  return (
    <div className="w-11 h-11 rounded-full bg-[#f1f1ee] flex items-center justify-center">
      <ArrowDown className="w-5 h-5 text-[#3e4242]" strokeWidth={1.8} />
    </div>
  );
};

export default function MobileTransactionsList() {
  const { transactions } = useData();
  const items = (transactions || []).slice(0, 5);

  return (
    <div className="mt-7" data-testid="mobile-transactions">
      <div className="flex items-end justify-between mb-2">
        <h2 className="text-[18px] font-semibold text-[#163300]">Transactions</h2>
        <Link
          to="/transactions"
          className="text-[14px] font-medium text-[#163300] underline underline-offset-2"
        >
          See all
        </Link>
      </div>
      <ul className="divide-y divide-[#eaeaea]">
        {items.length === 0 && (
          <li className="py-8 text-center text-[#6f6f6f]">No transactions yet</li>
        )}
        {items.map((t) => (
          <li
            key={t.id}
            className="flex items-center gap-3 py-3.5"
          >
            <TxIcon t={t} />
            <div className="flex-1 min-w-0">
              <p className="text-[16px] font-semibold text-[#163300] truncate">{t.party}</p>
              <p className="text-[13px] text-[#6f6f6f] mt-0.5">
                {t.detail}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[16px] font-semibold text-[#163300]">
                {t.sign}{formatMoney(t.amount, t.currency)}{' '}
                <span className="font-normal text-[#6f6f6f]">{t.currency}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
