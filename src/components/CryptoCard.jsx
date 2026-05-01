import { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency, formatCompactNumber, formatPercentage } from '../utils/formatters';
import Sparkline from './Sparkline';

/**
 * CryptoCard — Mobile-optimized card layout for each cryptocurrency.
 * Memoized for performance.
 */
const CryptoCard = memo(function CryptoCard({ coin, rank, priceChange, onClick }) {
  const { isDark } = useTheme();

  const change24h = formatPercentage(coin.price_change_percentage_24h);

  const flashClass = priceChange === 'up'
    ? 'animate-flash-green'
    : priceChange === 'down'
      ? 'animate-flash-red'
      : '';

  return (
    <div
      id={`crypto-card-${coin.id}`}
      onClick={() => onClick(coin)}
      className={`glass-card rounded-xl p-3 sm:p-4 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] animate-float-up ${flashClass}`}
      style={{ animationDelay: `${(rank - 1) * 40}ms` }}
    >
      {/* Top row: Logo, Name, Rank */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
            loading="lazy"
          />
          <div>
            <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {coin.name}
            </p>
            <p className={`text-xs uppercase font-medium ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
              {coin.symbol}
            </p>
          </div>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-lg ${isDark ? 'bg-dark-600 text-dark-200' : 'bg-gray-100 text-gray-500'}`}>
          #{rank}
        </span>
      </div>

      {/* Sparkline */}
      <div className="mb-3">
        <Sparkline
          data={coin.sparkline_in_7d?.price}
          priceChange={coin.price_change_percentage_7d_in_currency}
          width="100%"
          height={40}
        />
      </div>

      {/* Bottom row: Price, Change, Market Cap */}
      <div className="flex items-end justify-between">
        <div>
          <p className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {formatCurrency(coin.current_price)}
          </p>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
            MCap: {formatCompactNumber(coin.market_cap)}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-0.5 text-xs font-bold px-2.5 py-1.5 rounded-lg
            ${change24h.isPositive
              ? 'text-profit bg-profit-bg'
              : change24h.isPositive === false
                ? 'text-loss bg-loss-bg'
                : isDark ? 'text-dark-300 bg-dark-600' : 'text-gray-400 bg-gray-100'
            }
          `}
        >
          {change24h.isPositive !== null && (change24h.isPositive ? '▲' : '▼')} {change24h.text}
        </span>
      </div>
    </div>
  );
});

export default CryptoCard;
