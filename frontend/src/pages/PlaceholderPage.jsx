import React from 'react';
import Layout from '../components/wise/Layout';

export default function PlaceholderPage({ title }) {
  return (
    <Layout>
      <div className="bg-white border border-[#eaeaea] rounded-2xl p-12 text-center">
        <h1 className="text-[26px] font-bold text-[#163300] mb-2">{title}</h1>
        <p className="text-[15px] text-[#6f6f6f]">This page is part of the Wise dashboard preview.</p>
      </div>
    </Layout>
  );
}
