import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Settings as SettingsIcon, Coins, ListChecks, Megaphone,
  ExternalLink, LogOut, Menu, X,
} from 'lucide-react';

const navItems = [
  { to: '/admin/settings', icon: SettingsIcon, label: 'Settings' },
  { to: '/admin/currencies', icon: Coins, label: 'Currencies' },
  { to: '/admin/transactions', icon: ListChecks, label: 'Transactions' },
  { to: '/admin/banner', icon: Megaphone, label: 'Banner' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const logout = () => {
    localStorage.removeItem('wise_admin_token');
    navigate('/admin/login');
  };

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
      isActive ? 'bg-[#1f2330] text-white' : 'text-[#9aa0aa] hover:bg-[#1a1d27] hover:text-white'
    }`;

  const NavContent = ({ onClick }) => (
    <>
      <div className="px-5 py-5 border-b border-[#1f2330] flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#6b7280]">Wise Clone</p>
          <h1 className="text-lg font-bold">Admin Panel</h1>
        </div>
        <button
          onClick={onClick}
          className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#1a1d27]"
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((it) => (
          <NavLink key={it.to} to={it.to} className={linkCls} onClick={onClick}>
            <it.icon className="w-4 h-4" /> {it.label}
          </NavLink>
        ))}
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
    </>
  );

  return (
    <div className="min-h-screen bg-[#0f1116] text-white lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-[240px] shrink-0 border-r border-[#1f2330] sticky top-0 h-screen flex-col">
        <NavContent />
      </aside>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
        <aside
          className={`absolute left-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-[#0f1116] border-r border-[#1f2330] flex flex-col transform transition-transform duration-200 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <NavContent onClick={() => setOpen(false)} />
        </aside>
      </div>

      <main className="flex-1 min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#1f2330] sticky top-0 bg-[#0f1116] z-30">
          <button
            onClick={() => setOpen(true)}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1a1d27]"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-sm font-semibold">Admin Panel</h1>
          <button
            onClick={logout}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1a1d27]"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
