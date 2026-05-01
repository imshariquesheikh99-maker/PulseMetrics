import { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency, formatCompactNumber, formatPercentage } from '../utils/formatters';
import Sparkline from './Sparkline';

/**
 * CryptoRow — Individual cryptocurrency table row (desktop).
 * Memoized with React.memo for performance.
 */
const CryptoRow = memo(function CryptoRow({ coin, rank, priceChange, onClick }) {
  const { isDark } = useTheme();

  const change24h = formatPercentage(coin.price_change_percentage_24h);
  const change7d = formatPercentage(coin.price_change_percentage_7d_in_currency);
  const change1h = formatPercentage(coin.price_change_percentage_1h_in_currency);

  const flashClass = priceChange === 'up'
    ? 'animate-flash-green'
    : priceChange === 'down'
      ? 'animate-flash-red'
      : '';

  return (
    <tr
      id={`crypto-row-${coin.id}`}
      onClick={() => onClick(coin)}
      className={`table-row-hover cursor-pointer transition-colors duration-150 ${flashClass}
        ${isDark ? 'border-b border-dark-700/50' : 'border-b border-gray-100'}
      `}
    >
      {/* Rank */}
      <td className={`py-3.5 px-3 text-sm font-medium ${isDark ? 'text-dark-200' : 'text-gray-400'}`}>
        {rank}
      </td>

      {/* Name + Logo + Symbol */}
      <td className="py-3.5 px-3">
        <div className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-8 h-8 rounded-full"
            loading="lazy"
          />
          <div>
            <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {coin.name}
            </p>
            <p className={`text-xs uppercase font-medium ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
              {coin.symbol}
            </p>
          </div>
        </div>
      </td>

      {/* Price */}
      <td className={`py-3.5 px-3 text-sm font-semibold text-right ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {formatCurrency(coin.current_price)}
      </td>

      {/* 1h Change */}
      <td className="py-3.5 px-3 text-right hidden xl:table-cell">
        <PriceChange data={change1h} isDark={isDark} />
      </td>

      {/* 24h Change */}
      <td className="py-3.5 px-3 text-right">
        <PriceChange data={change24h} isDark={isDark} />
      </td>

      {/* 7d Change */}
      <td className="py-3.5 px-3 text-right hidden lg:table-cell">
        <PriceChange data={change7d} isDark={isDark} />
      </td>

      {/* Market Cap */}
      <td className={`py-3.5 px-3 text-sm font-medium text-right hidden lg:table-cell ${isDark ? 'text-dark-100' : 'text-gray-700'}`}>
        {formatCompactNumber(coin.market_cap)}
      </td>

      {/* Volume */}
      <td className={`py-3.5 px-3 text-sm font-medium text-right hidden xl:table-cell ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
        {formatCompactNumber(coin.total_volume)}
      </td>

      {/* Sparkline */}
      <td className="py-3.5 px-3 hidden xl:table-cell">
        <Sparkline
          data={coin.sparkline_in_7d?.price}
          priceChange={coin.price_change_percentage_7d_in_currency}
          width={120}
          height={36}
        />
      </td>
    </tr>
  );
});

/**
 * PriceChange — Color-coded percentage display.
 */
function PriceChange({ data, isDark }) {
  if (data.isPositive === null) {
    return <span className={`text-xs ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>—</span>;
  }

  return (
    <span
      className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-md
        ${data.isPositive
          ? 'text-profit bg-profit-bg'
          : 'text-loss bg-loss-bg'
        }
      `}
    >
      {data.isPositive ? '▲' : '▼'} {data.text}
    </span>
  );
}

export default CryptoRow;
