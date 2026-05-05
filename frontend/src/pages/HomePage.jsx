import React from 'react';
import Layout from '../components/wise/Layout';
import ActionPills from '../components/wise/ActionPills';
import MainAccountCard from '../components/wise/MainAccountCard';
import DoMoreCard from '../components/wise/DoMoreCard';
import UpdateBanner from '../components/wise/UpdateBanner';
import TransactionsPreview from '../components/wise/TransactionsPreview';
import TransferCalculator from '../components/wise/TransferCalculator';
import MobileCurrencyCards from '../components/wise/MobileCurrencyCards';
import MobileTransactionsList from '../components/wise/MobileTransactionsList';
import { useData } from '../lib/dataContext';
import { Info } from 'lucide-react';

export default function HomePage() {
  const { settings, loading } = useData();
  const balance = settings?.total_balance ?? 0;
  const currency = settings?.total_currency ?? 'USD';

  return (
    <Layout>
      {/* ===== MOBILE LAYOUT ===== */}
      <div className="lg:hidden">
        <div className="pt-2 pb-5">
          <p className="text-[14px] text-[#3e4242] flex items-center gap-1.5">
            Total balance
            <Info className="w-3.5 h-3.5 text-[#9aa0a0]" strokeWidth={2} />
          </p>
          <h1
            className="text-[32px] font-bold text-[#163300] tracking-tight mt-1"
            data-testid="mobile-total-balance"
          >
            {loading ? '—' : `${Number(balance).toFixed(2)} ${currency}`}
          </h1>
        </div>

        <MobileCurrencyCards />

        <MobileTransactionsList />

        <div className="mt-8">
          <h2 className="text-[18px] font-semibold text-[#163300] mb-3">Exchange rate</h2>
          <TransferCalculator />
        </div>

        <UpdateBanner />
      </div>

      {/* ===== DESKTOP LAYOUT (unchanged) ===== */}
      <div className="hidden lg:block">
        <div className="mb-3 mt-1 sm:mt-3">
          <p className="text-[13px] sm:text-[14px] text-[#6f6f6f]">Total balance ⓘ</p>
          <h1 className="text-[24px] sm:text-[28px] font-bold text-[#163300] tracking-tight mt-0.5">
            {loading ? '—' : `${Number(balance).toFixed(2)} ${currency}`}
          </h1>
        </div>
        <ActionPills />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <MainAccountCard />
          <DoMoreCard />
        </div>
        <UpdateBanner />
        <TransactionsPreview />
        <TransferCalculator />
      </div>
    </Layout>
  );
}
