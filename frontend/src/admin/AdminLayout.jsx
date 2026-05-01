import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Settings as SettingsIcon, Coins, ListChecks, Megaphone, ExternalLink, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('wise_admin_token');
    navigate('/admin/login');
  };

  const link = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
      isActive ? 'bg-[#1f2330] text-white' : 'text-[#9aa0aa] hover:bg-[#1a1d27] hover:text-white'
    }`;

  return (
    <div className="min-h-screen bg-[#0f1116] text-white flex">
      <aside className="w-[240px] shrink-0 border-r border-[#1f2330] sticky top-0 h-screen flex flex-col">
        <div className="px-5 py-5 border-b border-[#1f2330]">
          <p className="text-[11px] uppercase tracking-wider text-[#6b7280]">Wise Clone</p>
          <h1 className="text-lg font-bold">Admin Panel</h1>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <NavLink to="/admin/settings" className={link}>
            <SettingsIcon className="w-4 h-4" /> Settings
          </NavLink>
          <NavLink to="/admin/currencies" className={link}>
            <Coins className="w-4 h-4" /> Currencies
          </NavLink>
          <NavLink to="/admin/transactions" className={link}>
            <ListChecks className="w-4 h-4" /> Transactions
          </NavLink>
          <NavLink to="/admin/banner" className={link}>
            <Megaphone className="w-4 h-4" /> Banner
          </NavLink>
        </nav>
        <div className="p-3 border-t border-[#1f2330] space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#9aa0aa] hover:bg-[#1a1d27] hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4" /> View site
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#9aa0aa] hover:bg-[#1a1d27] hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-8">
        <Outlet />
      </main>
    </div>
  );
}
