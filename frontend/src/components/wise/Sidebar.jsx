import React, { useState } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  Home as HomeIcon,
  CreditCard,
  ListChecks,
  ArrowLeftRight,
  Calendar,
  RefreshCw,
  RotateCcw,
  FileText,
  Layers,
  ReceiptText,
  Link2,
  Zap,
  Users,
  ChevronUp,
  ChevronDown,
  X,
} from 'lucide-react';
import WiseLogo from './WiseLogo';

const topItems = [
  { to: '/', icon: HomeIcon, label: 'Home', exact: true },
  { to: '/cards', icon: CreditCard, label: 'Cards' },
  { to: '/transactions', icon: ListChecks, label: 'Transactions' }
];

const paymentItems = [
  { to: '/payments/scheduled', icon: Calendar, label: 'Scheduled' },
  { to: '/payments/direct-debits', icon: RefreshCw, label: 'Direct Debits' },
  { to: '/payments/recurring', icon: RotateCcw, label: 'Recurring card payments' },
  { to: '/payments/bills', icon: FileText, label: 'Bills' },
  { to: '/payments/batch', icon: Layers, label: 'Batch' },
  { to: '/payments/invoices', icon: ReceiptText, label: 'Invoices' },
  { to: '/payments/links', icon: Link2, label: 'Payment links' },
  { to: '/payments/quick-pay', icon: Zap, label: 'Quick Pay' }
];

const bottomItems = [{ to: '/team', icon: Users, label: 'Team' }];

export default function Sidebar({ onItemClick, showCloseBtn = false }) {
  const [paymentsOpen, setPaymentsOpen] = useState(true);
  const location = useLocation();
  const paymentsActive = location.pathname.startsWith('/payments');

  const handle = () => onItemClick && onItemClick();

  const Item = ({ to, icon: Icon, label, exact, indent = false }) => (
    <NavLink
      to={to}
      end={exact}
      onClick={handle}
      className={({ isActive }) =>
        `flex items-center gap-3 ${indent ? 'pl-10 pr-3' : 'px-3'} py-2 rounded-full text-[15px] transition-colors ${
          isActive ? 'bg-[#eaf3e6] text-[#163300] font-semibold' : 'text-[#3e4242] hover:bg-[#f4f4f2]'
        }`
      }
    >
      <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
      <span className="truncate">{label}</span>
    </NavLink>
  );

  return (
    <aside className="w-full lg:w-[240px] shrink-0 border-r border-[#eaeaea] bg-white h-full lg:h-screen lg:sticky lg:top-0 flex flex-col">
      <div className="px-6 pt-5 pb-4 flex items-center justify-between">
        <Link to="/" onClick={handle}>
          <WiseLogo size={26} />
        </Link>
        {showCloseBtn && (
          <button
            onClick={handle}
            className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#f4f4f2]"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-1">
          {topItems.map((it) => (
            <li key={it.to}><Item {...it} /></li>
          ))}
          <li>
            <button
              onClick={() => setPaymentsOpen(!paymentsOpen)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-full text-[15px] transition-colors ${
                paymentsActive ? 'bg-[#eaf3e6] text-[#163300] font-semibold' : 'text-[#3e4242] hover:bg-[#f4f4f2]'
              }`}
            >
              <span className="flex items-center gap-3">
                <ArrowLeftRight className="w-[18px] h-[18px]" strokeWidth={1.8} />
                Payments
              </span>
              {paymentsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {paymentsOpen && (
              <ul className="mt-1 space-y-1">
                {paymentItems.map((it) => (
                  <li key={it.to}><Item {...it} indent /></li>
                ))}
              </ul>
            )}
          </li>
          {bottomItems.map((it) => (
            <li key={it.to}><Item {...it} /></li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
