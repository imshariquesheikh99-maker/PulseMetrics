import { memo, useState, useEffect, useCallback } from 'react';
import { X, ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency, formatCompactNumber, formatSupply, formatPercentage } from '../utils/formatters';
import { fetchCoinDetail } from '../utils/api';
import { getMockCoinDetail } from '../utils/mockData';

const DetailDrawer = memo(function DetailDrawer({ coin, isOpen, onClose }) {
  const { isDark } = useTheme();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen && coin) {
      setLoading(true);
      setDetail(null);
      fetchCoinDetail(coin.id)
        .then(setDetail)
        .catch(() => {
          // Fall back to mock detail data
          const mock = getMockCoinDetail(coin.id);
          setDetail(mock);
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, coin]);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setClosing(false); onClose(); }, 250);
  }, [onClose]);

  if (!isOpen && !closing) return null;

  const md = detail?.market_data;
  const sparkData = coin?.sparkline_in_7d?.price?.map((p, i) => ({ value: p, i })) || [];
  const isUp = coin?.price_change_percentage_24h >= 0;
  const color = isUp ? '#00d4aa' : '#ff4757';

  const metrics = md ? [
    { label: '24h High', value: formatCurrency(md.high_24h?.usd) },
    { label: '24h Low', value: formatCurrency(md.low_24h?.usd) },
    { label: 'All-Time High', value: formatCurrency(md.ath?.usd) },
    { label: 'ATH Change', value: formatPercentage(md.ath_change_percentage?.usd).text },
    { label: 'Circulating Supply', value: formatSupply(md.circulating_supply, coin?.symbol) },
    { label: 'Total Supply', value: formatSupply(md.total_supply, coin?.symbol) },
    { label: 'Max Supply', value: md.max_supply ? formatSupply(md.max_supply, coin?.symbol) : '∞' },
    { label: 'Fully Diluted Val.', value: formatCompactNumber(md.fully_diluted_valuation?.usd) },
  ] : [];

  const changes = md ? [
    { label: '1h', val: md.price_change_percentage_1h_in_currency?.usd },
    { label: '24h', val: md.price_change_percentage_24h },
    { label: '7d', val: md.price_change_percentage_7d },
    { label: '30d', val: md.price_change_percentage_30d },
  ] : [];

  return (
    <div className="fixed inset-0 z-50 flex justify-end" id="detail-drawer">
      <div className={`absolute inset-0 drawer-overlay ${closing ? 'animate-fade-out' : 'animate-fade-in'}`} onClick={handleClose} />
      <div className={`relative w-full sm:max-w-md h-full overflow-y-auto ${closing ? 'animate-slide-out' : 'animate-slide-in'} ${isDark ? 'bg-dark-800' : 'bg-white'} shadow-2xl`}>
        {/* Header */}
        <div className={`sticky top-0 z-10 flex items-center justify-between p-3 sm:p-4 border-b ${isDark ? 'bg-dark-800 border-dark-600' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center gap-3">
            {coin && <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />}
            <div>
              <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{coin?.name}</h2>
              <span className={`text-xs uppercase font-medium ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>{coin?.symbol}</span>
            </div>
          </div>
          <button onClick={handleClose} className={`p-2 rounded-lg cursor-pointer transition-colors ${isDark ? 'hover:bg-dark-600 text-dark-200' : 'hover:bg-gray-100 text-gray-400'}`} id="drawer-close-btn">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 sm:p-4 space-y-5 sm:space-y-6 pb-8">
          {/* Price */}
          <div>
            <p className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{formatCurrency(coin?.current_price)}</p>
            <div className="flex items-center gap-2 mt-1">
              {isUp ? <TrendingUp className="w-4 h-4 text-profit" /> : <TrendingDown className="w-4 h-4 text-loss" />}
              <span className={`text-sm font-semibold ${isUp ? 'text-profit' : 'text-loss'}`}>{formatPercentage(coin?.price_change_percentage_24h).text}</span>
              <span className={`text-xs ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>24h</span>
            </div>
          </div>

          {/* Chart */}
          {sparkData.length > 0 && (
            <div className={`rounded-xl p-3 ${isDark ? 'bg-dark-700' : 'bg-gray-50'}`}>
              <p className={`text-xs font-medium mb-2 ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>7-Day Price Chart</p>
              <ResponsiveContainer width="100%" height={130}>
                <AreaChart data={sparkData}>
                  <defs>
                    <linearGradient id="drawerGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip contentStyle={{ background: isDark ? '#1a1a3e' : '#fff', border: 'none', borderRadius: '8px', fontSize: '12px' }} formatter={(val) => [formatCurrency(val), 'Price']} labelFormatter={() => ''} />
                  <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill="url(#drawerGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Price Changes */}
          {changes.length > 0 && (
            <div>
              <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>Price Change</p>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {changes.map(c => {
                  const p = formatPercentage(c.val);
                  return (
                    <div key={c.label} className={`text-center p-2 sm:p-2.5 rounded-lg ${isDark ? 'bg-dark-700' : 'bg-gray-50'}`}>
                      <p className={`text-[10px] sm:text-xs mb-0.5 sm:mb-1 ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>{c.label}</p>
                      <p className={`text-xs sm:text-sm font-bold ${p.isPositive ? 'text-profit' : p.isPositive === false ? 'text-loss' : isDark ? 'text-dark-200' : 'text-gray-500'}`}>{p.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Deep Metrics */}
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className={`h-10 rounded-lg animate-shimmer ${isDark ? 'bg-dark-700' : 'bg-gray-100'}`} />
              ))}
            </div>
          ) : metrics.length > 0 ? (
            <div>
              <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>Market Data</p>
              <div className="space-y-1">
                {metrics.map(m => (
                  <div key={m.label} className={`flex justify-between items-center py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg ${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-50'} transition-colors gap-2`}>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-dark-200' : 'text-gray-500'} shrink-0`}>{m.label}</span>
                    <span className={`text-xs sm:text-sm font-semibold text-right ${isDark ? 'text-white' : 'text-gray-900'} truncate`}>{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* CoinGecko Link */}
          {coin && (
            <a href={`https://www.coingecko.com/en/coins/${coin.id}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-accent-primary/10 text-accent-primary font-medium text-sm hover:bg-accent-primary/20 transition-colors">
              View on CoinGecko <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
});

export default DetailDrawer;
