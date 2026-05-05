import React from 'react';
import { Send, Plus, Link2, FileText, Layers, Receipt } from 'lucide-react';

const actions = [
  { label: 'Send', icon: Send, primary: true },
  { label: 'Add money', icon: Plus },
  { label: 'Create payment link', icon: Link2 },
  { label: 'Create invoice', icon: FileText },
  { label: 'Set up batch payment', icon: Layers },
  { label: 'Pay invoice', icon: Receipt }
];

export default function ActionPills() {
  return (
    <div
      className="-mx-4 sm:mx-0 px-4 sm:px-0 mb-6 flex items-center gap-2.5 overflow-x-auto sm:flex-wrap sm:overflow-visible no-scrollbar"
      data-testid="action-pills"
    >
      {actions.map((a) => {
        const Icon = a.icon;
        if (a.primary) {
          return (
            <button
              key={a.label}
              data-testid={`action-${a.label.toLowerCase().replace(/\s+/g, '-')}`}
              className="shrink-0 inline-flex items-center gap-2 bg-[#9fe870] hover:bg-[#8fd862] text-[#163300] text-sm font-semibold rounded-full px-5 py-2.5 transition-colors whitespace-nowrap"
            >
              <Icon className="w-4 h-4" strokeWidth={2.2} />
              {a.label}
            </button>
          );
        }
        return (
          <button
            key={a.label}
            data-testid={`action-${a.label.toLowerCase().replace(/\s+/g, '-')}`}
            className="shrink-0 inline-flex items-center gap-2 bg-white border border-[#e6e6e2] hover:border-[#163300] text-[#163300] text-sm font-medium rounded-full px-4 py-2.5 transition-colors whitespace-nowrap"
          >
            <Icon className="w-4 h-4" strokeWidth={1.8} />
            {a.label}
          </button>
        );
      })}
    </div>
  );
}
