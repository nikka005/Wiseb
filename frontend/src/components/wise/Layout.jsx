import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import InstallPWA from './InstallPWA';
import BottomTabBar from './BottomTabBar';
import { Bell, User } from 'lucide-react';
import { useData } from '../../lib/dataContext';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { settings } = useData();
  const initials = settings?.initials || 'RL';

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll when drawer open
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div className="min-h-screen bg-[#f7f7f5] lg:flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile drawer (kept for "Manage" tab on mobile) */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
        <div
          className={`absolute left-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-white shadow-xl transform transition-transform duration-200 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <Sidebar onItemClick={() => setOpen(false)} showCloseBtn />
        </div>
      </div>

      <main className="flex-1 min-w-0">
        {/* Mobile header — avatar (left) | bell + install (right) */}
        <div
          className="flex items-center justify-between px-4 py-3 lg:hidden bg-white sticky top-0 z-30"
          data-testid="mobile-header"
        >
          <button
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-full bg-[#163300] text-white flex items-center justify-center text-xs font-semibold hover:opacity-90"
            aria-label="Profile"
            data-testid="mobile-avatar"
          >
            {initials}
            <span className="sr-only"><User /></span>
          </button>
          <div className="flex items-center gap-2">
            <button
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f4f4f2] relative"
              aria-label="Notifications"
              data-testid="mobile-bell"
            >
              <Bell className="w-5 h-5 text-[#163300]" strokeWidth={1.8} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ff5b5b]" />
            </button>
            <InstallPWA variant="icon" />
          </div>
        </div>

        {/* Desktop topbar (hidden on mobile) */}
        <div className="hidden lg:block">
          <Topbar />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 pb-24 lg:pb-20 max-w-[1280px]">{children}</div>
      </main>

      <BottomTabBar />
    </div>
  );
}
