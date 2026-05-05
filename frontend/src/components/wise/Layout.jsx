import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import WiseLogo from './WiseLogo';
import InstallPWA from './InstallPWA';
import { Menu } from 'lucide-react';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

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

      {/* Mobile drawer */}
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
        {/* Mobile header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#eaeaea] lg:hidden bg-white sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f4f4f2]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-[#163300]" />
            </button>
            <Link to="/" className="flex items-center"><WiseLogo size={22} /></Link>
          </div>
          <InstallPWA variant="icon" />
        </div>

        <Topbar />
        <div className="px-4 sm:px-6 lg:px-8 pb-20 max-w-[1280px]">{children}</div>
      </main>
    </div>
  );
}
