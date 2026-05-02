import React from 'react';
import { ArrowDown, RefreshCw, ChevronRight, ArrowUp } from 'lucide-react';
import { formatMoney } from '../../lib/wiseUtils';
import { Link } from 'react-router-dom';
import { useData } from '../../lib/dataContext';

const IconForType = ({ type }) => {
  if (type === 'converted') {
    return (
      <div className="w-9 h-9 rounded-full bg-[#f1f1ee] flex items-center justify-center">
        <RefreshCw className="w-4 h-4 text-[#3e4242]" strokeWidth={1.8} />
      </div>
    );
  }
  if (type === 'sent') {
    return (
      <div className="w-9 h-9 rounded-full bg-[#f1f1ee] flex items-center justify-center">
        <ArrowUp className="w-4 h-4 text-[#3e4242]" strokeWidth={1.8} />
      </div>
    );
  }
  return (
    <div className="w-9 h-9 rounded-full bg-[#f1f1ee] flex items-center justify-center">
      <ArrowDown className="w-4 h-4 text-[#3e4242]" strokeWidth={1.8} />
    </div>
  );
};

export default function TransactionsPreview() {
  const { transactions } = useData();
  const items = (transactions || []).slice(0, 4);
  return (
    <div className="mt-10">
      <div className="flex items-end justify-between mb-3">
        <h2 className="text-[22px] font-bold text-[#163300] tracking-tight">Transactions</h2>
        <Link
          to="/transactions"
          className="text-[14px] font-semibold text-[#163300] underline underline-offset-2 hover:no-underline"
        >
          See all
        </Link>
      </div>
      <ul className="divide-y divide-[#eaeaea] bg-white rounded-2xl border border-[#eaeaea] overflow-hidden">
        {items.length === 0 && (
          <li className="px-5 py-8 text-center text-[#6f6f6f]">No transactions yet</li>
        )}
        {items.map((t) => (
          <li key={t.id} className="flex items-center gap-4 px-5 py-4 hover:bg-[#fafaf8] cursor-pointer transition-colors">
            <IconForType type={t.type} />
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-[#163300] truncate">{t.party}</p>
              <p className="text-[13px] text-[#6f6f6f] mt-0.5">
                {t.detail}{t.date_group !== 'In progress' ? ` · ${t.date}` : ''}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[15px] font-semibold text-[#163300]">
                {t.sign}{formatMoney(t.amount, t.currency)}
                <span className="ml-1 text-[#6f6f6f] font-normal">{t.currency}</span>
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#6f6f6f]" />
          </li>
        ))}
      </ul>
    </div>
  );
}
