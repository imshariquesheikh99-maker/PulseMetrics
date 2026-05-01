import { memo } from 'react';
import { TrendingUp, BarChart3, Bitcoin, Coins } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { formatCompactNumber, formatNumber } from '../utils/formatters';

/**
 * StatsBar — Display global market statistics in glassmorphic cards.
 */
const StatsBar = memo(function StatsBar({ globalData }) {
  const { isDark } = useTheme();

  if (!globalData) return null;

  const stats = [
    {
      id: 'total-market-cap',
      label: 'Total Market Cap',
      value: formatCompactNumber(globalData.total_market_cap?.usd),
      icon: TrendingUp,
      color: 'text-accent-primary',
      bgColor: 'bg-accent-primary/10',
    },
    {
      id: 'total-volume',
      label: '24h Volume',
      value: formatCompactNumber(globalData.total_volume?.usd),
      icon: BarChart3,
      color: 'text-accent-secondary',
      bgColor: 'bg-accent-secondary/10',
    },
    {
      id: 'btc-dominance',
      label: 'BTC Dominance',
      value: `${globalData.market_cap_percentage?.btc?.toFixed(1)}%`,
      icon: Bitcoin,
      color: 'text-orange-400',
      bgColor: 'bg-orange-400/10',
    },
    {
      id: 'active-cryptos',
      label: 'Active Cryptos',
      value: formatNumber(globalData.active_cryptocurrencies),
      icon: Coins,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          id={stat.id}
          className="glass-card rounded-xl p-3 sm:p-4 animate-float-up"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-1.5 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
            </div>
            <span className={`text-xs font-medium ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
              {stat.label}
            </span>
          </div>
          <p className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
});

export default StatsBar;
