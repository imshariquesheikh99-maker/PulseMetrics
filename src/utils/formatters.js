/**
 * Format a number as USD currency.
 * For values >= 1, show 2 decimal places.
 * For values < 1, show up to 6 significant digits.
 */
export function formatCurrency(value) {
  if (value == null || isNaN(value)) return '—';

  if (Math.abs(value) >= 1) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  // For small values (< $1), show more precision
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(value);
}

/**
 * Format a large number with abbreviations (K, M, B, T).
 */
export function formatCompactNumber(value) {
  if (value == null || isNaN(value)) return '—';

  const tiers = [
    { threshold: 1e12, suffix: 'T' },
    { threshold: 1e9, suffix: 'B' },
    { threshold: 1e6, suffix: 'M' },
    { threshold: 1e3, suffix: 'K' },
  ];

  for (const tier of tiers) {
    if (Math.abs(value) >= tier.threshold) {
      const scaled = value / tier.threshold;
      return `$${scaled.toFixed(2)}${tier.suffix}`;
    }
  }

  return formatCurrency(value);
}

/**
 * Format a percentage value with color indication.
 * Returns { text, isPositive }
 */
export function formatPercentage(value) {
  if (value == null || isNaN(value)) return { text: '—', isPositive: null };

  const isPositive = value >= 0;
  const formatted = `${isPositive ? '+' : ''}${value.toFixed(2)}%`;

  return { text: formatted, isPositive };
}

/**
 * Format a number with commas.
 */
export function formatNumber(value) {
  if (value == null || isNaN(value)) return '—';

  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Format a supply number with abbreviation.
 */
export function formatSupply(value, symbol = '') {
  if (value == null || isNaN(value)) return '—';

  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(value);

  return symbol ? `${formatted} ${symbol.toUpperCase()}` : formatted;
}

/**
 * Format a timestamp to relative or absolute time.
 */
export function formatTimeAgo(date) {
  if (!date) return '';

  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);

  if (diffSecs < 10) return 'Just now';
  if (diffSecs < 60) return `${diffSecs}s ago`;
  if (diffMins < 60) return `${diffMins}m ago`;

  return then.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
