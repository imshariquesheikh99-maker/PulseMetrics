import { memo, useMemo } from 'react';
import { TrendingUp, TrendingDown, Flame } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency, formatPercentage } from '../utils/formatters';

/**
 * TopMovers — Displays top gainers and losers in horizontal scrollable cards.
 */
const TopMovers = memo(function TopMovers({ data, onCoinClick }) {
  const { isDark } = useTheme();

  const { gainers, losers } = useMemo(() => {
    if (!data || data.length === 0) return { gainers: [], losers: [] };

    const sorted = [...data].sort(
      (a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)
    );

    return {
      gainers: sorted.slice(0, 5),
      losers: sorted.slice(-5).reverse(),
    };
  }, [data]);

  if (data.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Top Gainers */}
      <div className={`rounded-xl p-3 sm:p-4 ${isDark ? 'bg-dark-800/50' : 'bg-white shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-profit/10">
            <TrendingUp className="w-4 h-4 text-profit" />
          </div>
          <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            🔥 Top Gainers
          </h3>
          <span className={`text-xs ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>24h</span>
        </div>
        <div className="space-y-2">
          {gainers.map((coin) => (
            <MoverRow key={coin.id} coin={coin} isDark={isDark} onClick={onCoinClick} />
          ))}
        </div>
      </div>

      {/* Top Losers */}
      <div className={`rounded-xl p-3 sm:p-4 ${isDark ? 'bg-dark-800/50' : 'bg-white shadow-sm'}`}>
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-loss/10">
            <TrendingDown className="w-4 h-4 text-loss" />
          </div>
          <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            📉 Top Losers
          </h3>
          <span className={`text-xs ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>24h</span>
        </div>
        <div className="space-y-2">
          {losers.map((coin) => (
            <MoverRow key={coin.id} coin={coin} isDark={isDark} onClick={onCoinClick} />
          ))}
        </div>
      </div>
    </div>
  );
});

function MoverRow({ coin, isDark, onClick }) {
  const change = formatPercentage(coin.price_change_percentage_24h);

  return (
    <div
      onClick={() => onClick(coin)}
      className={`flex items-center justify-between py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 hover:scale-[1.01] ${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-50'}`}
    >
      <div className="flex items-center gap-2 sm:gap-2.5">
        <img src={coin.image} alt={coin.name} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full" loading="lazy" />
        <div className="min-w-0">
          <p className={`text-xs sm:text-sm font-semibold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{coin.name}</p>
          <p className={`text-[10px] sm:text-xs uppercase ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>{coin.symbol}</p>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {formatCurrency(coin.current_price)}
        </p>
        <span className={`text-[10px] sm:text-xs font-bold ${change.isPositive ? 'text-profit' : 'text-loss'}`}>
          {change.isPositive ? '▲' : '▼'} {change.text}
        </span>
      </div>
    </div>
  );
}

export default TopMovers;
