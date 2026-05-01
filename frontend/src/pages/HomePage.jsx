import React from 'react';
import Layout from '../components/wise/Layout';
import ActionPills from '../components/wise/ActionPills';
import MainAccountCard from '../components/wise/MainAccountCard';
import DoMoreCard from '../components/wise/DoMoreCard';
import UpdateBanner from '../components/wise/UpdateBanner';
import TransactionsPreview from '../components/wise/TransactionsPreview';
import TransferCalculator from '../components/wise/TransferCalculator';
import { useData } from '../lib/dataContext';

export default function HomePage() {
  const { settings, loading } = useData();
  const balance = settings?.total_balance ?? 0;
  const currency = settings?.total_currency ?? 'USD';

  return (
    <Layout>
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
    </Layout>
  );
}
