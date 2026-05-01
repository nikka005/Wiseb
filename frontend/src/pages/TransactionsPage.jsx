import React, { useMemo, useState } from 'react';
import Layout from '../components/wise/Layout';
import { formatMoney } from '../lib/wiseUtils';
import {
  ArrowLeft, ArrowDown, ArrowUp, RefreshCw, ChevronRight,
  Search, SlidersHorizontal, Download, FileBarChart2, Paperclip,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../lib/dataContext';

const groupOrder = ['In progress', 'Today', 'Yesterday', 'This week', 'Earlier'];

const IconForType = ({ type }) => {
  const Inner =
    type === 'converted' ? RefreshCw : type === 'sent' ? ArrowUp : ArrowDown;
  return (
    <div className="w-9 h-9 rounded-full bg-[#f1f1ee] flex items-center justify-center shrink-0">
      <Inner className="w-4 h-4 text-[#3e4242]" strokeWidth={1.8} />
    </div>
  );
};

export default function TransactionsPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { transactions } = useData();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return transactions || [];
    return (transactions || []).filter(
      (t) => t.party.toLowerCase().includes(q) || t.detail.toLowerCase().includes(q)
    );
  }, [query, transactions]);

  const grouped = useMemo(() => {
    const map = {};
    filtered.forEach((t) => {
      const g = t.date_group || 'Earlier';
      if (!map[g]) map[g] = [];
      map[g].push(t);
    });
    const ordered = groupOrder.filter((g) => map[g]).map((g) => ({ group: g, items: map[g] }));
    Object.keys(map).forEach((g) => {
      if (!groupOrder.includes(g)) ordered.push({ group: g, items: map[g] });
    });
    return ordered;
  }, [filtered]);

  return (
    <Layout>
      <div className="mb-4 sm:mb-6 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-white border border-[#e6e6e2] flex items-center justify-center hover:bg-[#f4f4f2] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#163300]" />
        </button>
      </div>

      <h1 className="text-[22px] sm:text-[26px] font-bold text-[#163300] tracking-tight mb-3 sm:mb-4">
        Transactions
      </h1>

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6">
        <div className="flex-1 min-w-[200px] sm:max-w-[420px] relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6f6f6f]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full pl-9 pr-4 py-2.5 rounded-full border border-[#e6e6e2] text-sm bg-white outline-none focus:border-[#163300] transition-colors"
          />
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <button className="inline-flex items-center gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] text-sm font-semibold rounded-full px-4 py-2.5 transition-colors">
            <SlidersHorizontal className="w-4 h-4" strokeWidth={2} />
            Filters
          </button>
          <button className="inline-flex items-center gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] text-sm font-semibold rounded-full px-4 py-2.5 transition-colors">
            <Download className="w-4 h-4" strokeWidth={2} />
            Download
          </button>
          <button className="hidden sm:inline-flex items-center gap-2 text-[#163300] text-sm font-semibold hover:underline ml-auto">
            <FileBarChart2 className="w-4 h-4" strokeWidth={1.8} />
            Statements and reports
          </button>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white border border-[#eaeaea] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[140px_1fr_120px_180px_24px] items-center px-6 py-3 text-[13px] font-medium text-[#6f6f6f] border-b border-[#eaeaea]">
          <span>Date</span>
          <span>Details</span>
          <span>Attachment</span>
          <span className="text-right">Amount</span>
          <span />
        </div>
        {grouped.length === 0 && (
          <div className="px-6 py-10 text-center text-[#6f6f6f]">No transactions found</div>
        )}
        {grouped.map(({ group, items }) =>
          items.map((t, idx) => (
            <div
              key={t.id}
              className="grid grid-cols-[140px_1fr_120px_180px_24px] items-center px-6 py-4 hover:bg-[#fafaf8] cursor-pointer border-b border-[#f0f0ee] last:border-b-0 transition-colors"
            >
              <span className="text-[14px] text-[#3e4242]">
                {idx === 0 ? (group === 'In progress' ? 'In progress' : t.date) : ''}
              </span>
              <div className="flex items-center gap-3 min-w-0">
                <IconForType type={t.type} />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-[#163300] truncate">{t.party}</p>
                  <p className="text-[13px] text-[#6f6f6f] truncate">{t.detail}</p>
                </div>
              </div>
              <button className="w-9 h-9 rounded-full bg-[#f1f1ee] hover:bg-[#e7e7e3] flex items-center justify-center transition-colors">
                <Paperclip className="w-4 h-4 text-[#3e4242]" strokeWidth={1.8} />
              </button>
              <div className="text-right">
                <span className="text-[15px] font-semibold text-[#163300]">
                  {t.sign}{formatMoney(t.amount, t.currency)}
                </span>
                <span className="ml-1 text-[#6f6f6f] font-normal">{t.currency}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6f6f6f] justify-self-end" />
            </div>
          ))
        )}
      </div>

      {/* Mobile list (grouped) */}
      <div className="md:hidden space-y-5">
        {grouped.length === 0 && (
          <div className="bg-white border border-[#eaeaea] rounded-2xl px-5 py-8 text-center text-[#6f6f6f]">
            No transactions found
          </div>
        )}
        {grouped.map(({ group, items }) => (
          <div key={group}>
            <p className="text-[13px] font-semibold text-[#3e4242] mb-2 px-1">
              {group === 'In progress' ? 'In progress' : group}
            </p>
            <ul className="bg-white border border-[#eaeaea] rounded-2xl divide-y divide-[#f0f0ee] overflow-hidden">
              {items.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center gap-3 px-4 py-3.5 active:bg-[#fafaf8] transition-colors"
                >
                  <IconForType type={t.type} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold text-[#163300] truncate">{t.party}</p>
                    <p className="text-[12px] text-[#6f6f6f] truncate">
                      {t.detail}{group !== 'In progress' ? ` · ${t.date}` : ''}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[14px] font-semibold text-[#163300] whitespace-nowrap">
                      {t.sign}{formatMoney(t.amount, t.currency)}
                    </p>
                    <p className="text-[11px] text-[#6f6f6f]">{t.currency}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <button className="w-full inline-flex items-center justify-center gap-2 text-[#163300] text-sm font-semibold py-2 hover:underline">
          <FileBarChart2 className="w-4 h-4" strokeWidth={1.8} />
          Statements and reports
        </button>
      </div>
    </Layout>
  );
}
