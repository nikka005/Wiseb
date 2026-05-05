import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home as HomeIcon, CreditCard, Send, Users, Grid3x3 } from 'lucide-react';

const TabLink = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    end={to === '/'}
    data-testid={`tab-${label.toLowerCase()}`}
    className={({ isActive }) =>
      `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors ${
        isActive ? 'text-[#163300]' : 'text-[#6f6f6f]'
      }`
    }
  >
    <Icon className="w-5 h-5" strokeWidth={1.8} />
    <span className="text-[11px] font-medium">{label}</span>
  </NavLink>
);

export default function BottomTabBar() {
  const navigate = useNavigate();
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#eaeaea] flex items-stretch px-2 pt-1"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 6px)' }}
      data-testid="bottom-tab-bar"
    >
      <TabLink to="/" icon={HomeIcon} label="Home" />
      <TabLink to="/cards" icon={CreditCard} label="Card" />

      {/* Center Send action */}
      <div className="flex-1 flex justify-center -mt-5">
        <button
          onClick={() => navigate('/send')}
          data-testid="tab-send"
          className="w-14 h-14 rounded-full bg-[#9fe870] hover:bg-[#8fd862] active:bg-[#7fc94f] text-[#163300] shadow-[0_4px_14px_rgba(159,232,112,0.55)] flex flex-col items-center justify-center transition-colors"
          aria-label="Send"
        >
          <Send className="w-5 h-5" strokeWidth={2.2} />
          <span className="text-[10px] font-semibold leading-none mt-0.5">Send</span>
        </button>
      </div>

      <TabLink to="/recipients" icon={Users} label="Recipients" />
      <TabLink to="/manage" icon={Grid3x3} label="Manage" />
    </nav>
  );
}
