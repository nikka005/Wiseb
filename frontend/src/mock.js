// Mock data for Wise clone

export const userData = {
  initials: 'RL',
  name: 'Rnock Digital LLC',
  totalBalance: 25.53,
  totalCurrency: 'USD',
  earnAmount: 75,
  earnCurrency: '£'
};

export const currencies = [
  { code: 'EUR', flag: '🇪🇺', symbol: '€', amount: 20.04, country: 'European Union' },
  { code: 'GBP', flag: '🇬🇧', symbol: '£', amount: 0.47, country: 'United Kingdom' },
  { code: 'AUD', flag: '🇦🇺', symbol: 'A$', amount: 0.83, country: 'Australia' },
  { code: 'USD', flag: '🇺🇸', symbol: '$', amount: 0.56, country: 'United States' }
];

// Reference "today" = 29 Apr 2026 (Wednesday)
export const todayLabel = '29 Apr 2026';

export const transactions = [
  {
    id: 't1',
    date: 'In progress',
    dateGroup: 'In progress',
    type: 'received',
    party: 'U.S. BANK N.A.',
    detail: 'Receiving',
    amount: 0.11,
    currency: 'USD',
    sign: ''
  },
  {
    id: 't2',
    date: '29 Apr 2026',
    dateGroup: 'Today',
    type: 'converted',
    party: 'U.S. BANK N.A.',
    detail: 'Sent by you',
    amount: 0.30,
    currency: 'USD',
    sign: ''
  },
  {
    id: 't3',
    date: '29 Apr 2026',
    dateGroup: 'Today',
    type: 'converted',
    party: 'U.S. BANK N.A.',
    detail: 'Sent by you',
    amount: 0.11,
    currency: 'USD',
    sign: ''
  },
  {
    id: 't4',
    date: '29 Apr 2026',
    dateGroup: 'Today',
    type: 'received',
    party: 'U.S. BANK N.A.',
    detail: 'Received',
    amount: 0.30,
    currency: 'USD',
    sign: '+'
  },
  {
    id: 't5',
    date: '28 Apr 2026',
    dateGroup: 'Yesterday',
    type: 'received',
    party: 'Christin Granso',
    detail: 'Received',
    amount: 20,
    currency: 'EUR',
    sign: '+'
  },
  {
    id: 't6',
    date: '28 Apr 2026',
    dateGroup: 'Yesterday',
    type: 'sent',
    party: 'Amazon UK',
    detail: 'Card payment',
    amount: 12.99,
    currency: 'GBP',
    sign: '-'
  },
  {
    id: 't7',
    date: '27 Apr 2026',
    dateGroup: 'This week',
    type: 'converted',
    party: 'Currency conversion',
    detail: 'EUR to GBP',
    amount: 5.00,
    currency: 'EUR',
    sign: '-'
  },
  {
    id: 't8',
    date: '26 Apr 2026',
    dateGroup: 'This week',
    type: 'sent',
    party: 'Spotify AB',
    detail: 'Card payment',
    amount: 9.99,
    currency: 'EUR',
    sign: '-'
  },
  {
    id: 't9',
    date: '22 Apr 2026',
    dateGroup: 'Earlier',
    type: 'received',
    party: 'John Doe',
    detail: 'Received',
    amount: 150.00,
    currency: 'USD',
    sign: '+'
  },
  {
    id: 't10',
    date: '18 Apr 2026',
    dateGroup: 'Earlier',
    type: 'sent',
    party: 'Netflix',
    detail: 'Subscription',
    amount: 15.99,
    currency: 'USD',
    sign: '-'
  }
];

export const exchangeChart = [
  { date: '30 Mar 2026', rate: 66.48 },
  { date: '31 Mar 2026', rate: 66.85 },
  { date: '1 Apr 2026', rate: 67.12 },
  { date: '2 Apr 2026', rate: 66.95 },
  { date: '3 Apr 2026', rate: 67.30 },
  { date: '4 Apr 2026', rate: 67.60 },
  { date: '5 Apr 2026', rate: 67.45 },
  { date: '6 Apr 2026', rate: 67.20 },
  { date: '7 Apr 2026', rate: 67.85 },
  { date: '8 Apr 2026', rate: 68.10 },
  { date: '9 Apr 2026', rate: 67.95 },
  { date: '10 Apr 2026', rate: 67.75 },
  { date: '11 Apr 2026', rate: 67.55 },
  { date: '12 Apr 2026', rate: 67.40 },
  { date: '13 Apr 2026', rate: 67.20 },
  { date: '14 Apr 2026', rate: 67.50 },
  { date: '15 Apr 2026', rate: 67.68 },
  { date: '16 Apr 2026', rate: 68.25 },
  { date: '17 Apr 2026', rate: 68.70 },
  { date: '18 Apr 2026', rate: 69.10 },
  { date: '19 Apr 2026', rate: 68.95 },
  { date: '20 Apr 2026', rate: 68.80 },
  { date: '21 Apr 2026', rate: 68.65 },
  { date: '22 Apr 2026', rate: 68.90 },
  { date: '23 Apr 2026', rate: 69.15 },
  { date: '24 Apr 2026', rate: 69.34 },
  { date: '29 Apr 2026', rate: 69.34 }
];
