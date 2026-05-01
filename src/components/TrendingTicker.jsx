import { memo, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency, formatPercentage } from '../utils/formatters';

/**
 * TrendingTicker — Horizontal scrolling ticker showing trending coins.
 * CSS-only infinite scroll animation for performance.
 */
const TrendingTicker = memo(function TrendingTicker({ data }) {
  const { isDark } = useTheme();

  const tickerItems = useMemo(() => {
    if (!data || data.length === 0) return [];
    return data.slice(0, 15);
  }, [data]);

  if (tickerItems.length === 0) return null;

  return (
    <div className={`overflow-hidden py-2.5 border-y ${isDark ? 'border-dark-700 bg-dark-800/30' : 'border-gray-100 bg-gray-50/50'}`} id="trending-ticker">
      <div className="ticker-track flex gap-6">
        {/* Duplicate for seamless loop */}
        {[...tickerItems, ...tickerItems].map((coin, i) => {
          const change = formatPercentage(coin.price_change_percentage_24h);
          return (
            <div key={`${coin.id}-${i}`} className="flex items-center gap-2 shrink-0">
              <img src={coin.image} alt={coin.name} className="w-5 h-5 rounded-full" loading="lazy" />
              <span className={`text-xs font-semibold ${isDark ? 'text-dark-100' : 'text-gray-700'}`}>
                {coin.symbol.toUpperCase()}
              </span>
              <span className={`text-xs font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {formatCurrency(coin.current_price)}
              </span>
              <span className={`text-xs font-bold ${change.isPositive ? 'text-profit' : change.isPositive === false ? 'text-loss' : isDark ? 'text-dark-300' : 'text-gray-400'}`}>
                {change.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default TrendingTicker;
