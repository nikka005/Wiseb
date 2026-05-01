import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f7f5] flex">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <Topbar />
        <div className="px-8 pb-20 max-w-[1280px]">{children}</div>
      </main>
    </div>
  );
}
