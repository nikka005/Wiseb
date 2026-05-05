// Helpers
export const formatMoney = (amount, currency) => {
  const symbols = { USD: '$', EUR: '€', GBP: '£', AUD: 'A$', INR: '₹', CAD: 'C$' };
  const symbol = symbols[currency] || '';
  const formatted = amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (currency === 'EUR' || currency === 'GBP') return `${symbol}${formatted}`;
  if (currency === 'AUD') return `A$${formatted}`;
  return `${symbol}${formatted}`;
};
