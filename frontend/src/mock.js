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
    date: 'Today',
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
    date: 'Today',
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
    date: 'Today',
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
    date: 'Yesterday',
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
    date: 'Yesterday',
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
    date: '12 Apr',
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
    date: '10 Apr',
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
    date: '8 Apr',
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
    date: '5 Apr',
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
  { date: 'Mar 30', rate: 66.48 },
  { date: 'Mar 31', rate: 66.85 },
  { date: 'Apr 1', rate: 67.12 },
  { date: 'Apr 2', rate: 66.95 },
  { date: 'Apr 3', rate: 67.30 },
  { date: 'Apr 4', rate: 67.60 },
  { date: 'Apr 5', rate: 67.45 },
  { date: 'Apr 6', rate: 67.20 },
  { date: 'Apr 7', rate: 67.85 },
  { date: 'Apr 8', rate: 68.10 },
  { date: 'Apr 9', rate: 67.95 },
  { date: 'Apr 10', rate: 67.75 },
  { date: 'Apr 11', rate: 67.55 },
  { date: 'Apr 12', rate: 67.40 },
  { date: 'Apr 13', rate: 67.20 },
  { date: 'Apr 14', rate: 67.50 },
  { date: 'Apr 15', rate: 67.68 },
  { date: 'Apr 16', rate: 68.25 },
  { date: 'Apr 17', rate: 68.70 },
  { date: 'Apr 18', rate: 69.10 },
  { date: 'Apr 19', rate: 68.95 },
  { date: 'Apr 20', rate: 68.80 },
  { date: 'Apr 21', rate: 68.65 },
  { date: 'Apr 22', rate: 68.90 },
  { date: 'Apr 23', rate: 69.15 },
  { date: 'Apr 24', rate: 69.34 },
  { date: 'Today', rate: 69.34 }
];
