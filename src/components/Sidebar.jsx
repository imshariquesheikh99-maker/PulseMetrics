import { memo, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency, formatPercentage, formatCompactNumber } from '../utils/formatters';
import { TrendingUp, Newspaper, BookOpen, ArrowRight, Flame, Clock, Eye } from 'lucide-react';

/**
 * Sidebar — Right panel with trending, news, learning resources, and quick stats.
 */
const Sidebar = memo(function Sidebar({ data, onCoinClick }) {
  const { isDark } = useTheme();

  return (
    <aside className="space-y-4 w-full">
      {/* Trending Now */}
      <TrendingWidget data={data} isDark={isDark} onCoinClick={onCoinClick} />

      {/* Market Sentiment */}
      <SentimentWidget isDark={isDark} />

      {/* Crypto News */}
      <NewsWidget isDark={isDark} />

      {/* Learn Crypto */}
      <LearnWidget isDark={isDark} />
    </aside>
  );
});

/** Trending coins mini-list */
function TrendingWidget({ data, isDark, onCoinClick }) {
  const trending = data
    .slice()
    .sort((a, b) => Math.abs(b.price_change_percentage_24h || 0) - Math.abs(a.price_change_percentage_24h || 0))
    .slice(0, 6);

  return (
    <div className={`rounded-xl p-4 ${isDark ? 'bg-dark-800/60 border border-dark-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
      <div className="flex items-center gap-2 mb-3">
        <Flame className="w-4 h-4 text-orange-400" />
        <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Trending Now</h3>
      </div>
      <div className="space-y-1.5">
        {trending.map(coin => {
          const change = formatPercentage(coin.price_change_percentage_24h);
          return (
            <div
              key={coin.id}
              onClick={() => onCoinClick(coin)}
              className={`flex items-center justify-between py-2 px-2.5 rounded-lg cursor-pointer transition-all duration-200 hover:scale-[1.02] ${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-2">
                <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" loading="lazy" />
                <div>
                  <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{coin.symbol.toUpperCase()}</p>
                  <p className={`text-[10px] ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>{formatCurrency(coin.current_price)}</p>
                </div>
              </div>
              <span className={`text-[11px] font-bold ${change.isPositive ? 'text-profit' : 'text-loss'}`}>
                {change.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Market Sentiment gauge */
function SentimentWidget({ isDark }) {
  const [sentiment] = useState(68); // Fear & Greed index mock

  const getLabel = (val) => {
    if (val >= 75) return { text: 'Extreme Greed', color: 'text-profit' };
    if (val >= 55) return { text: 'Greed', color: 'text-emerald-400' };
    if (val >= 45) return { text: 'Neutral', color: 'text-amber-400' };
    if (val >= 25) return { text: 'Fear', color: 'text-orange-400' };
    return { text: 'Extreme Fear', color: 'text-loss' };
  };

  const label = getLabel(sentiment);

  return (
    <div className={`rounded-xl p-4 ${isDark ? 'bg-dark-800/60 border border-dark-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
      <div className="flex items-center gap-2 mb-3">
        <Eye className="w-4 h-4 text-accent-primary" />
        <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Market Sentiment</h3>
      </div>
      <div className="flex items-center gap-4">
        {/* Gauge */}
        <div className="relative w-16 h-16 shrink-0">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke={isDark ? '#1a1a3e' : '#e5e7eb'}
              strokeWidth="3"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="url(#gaugeGrad)"
              strokeWidth="3"
              strokeDasharray={`${sentiment}, 100`}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gaugeGrad">
                <stop offset="0%" stopColor="#ff4757" />
                <stop offset="50%" stopColor="#ffa502" />
                <stop offset="100%" stopColor="#00d4aa" />
              </linearGradient>
            </defs>
          </svg>
          <span className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {sentiment}
          </span>
        </div>
        <div>
          <p className={`text-base font-bold ${label.color}`}>{label.text}</p>
          <p className={`text-[11px] mt-0.5 ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>Fear & Greed Index</p>
        </div>
      </div>
    </div>
  );
}

/** Crypto news feed */
function NewsWidget({ isDark }) {
  const news = [
    { title: 'Bitcoin Surges Past $94K on ETF Inflows', time: '2h ago', tag: 'BTC' },
    { title: 'Ethereum Layer 2 Activity Hits Record', time: '4h ago', tag: 'ETH' },
    { title: 'Solana DeFi TVL Crosses $8 Billion', time: '5h ago', tag: 'SOL' },
    { title: 'SEC Approves New Spot Crypto ETFs', time: '7h ago', tag: 'Market' },
  ];

  return (
    <div className={`rounded-xl p-4 ${isDark ? 'bg-dark-800/60 border border-dark-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-accent-secondary" />
          <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Latest News</h3>
        </div>
        <span className="w-2 h-2 rounded-full bg-profit animate-pulse-live" title="Live" />
      </div>
      <div className="space-y-2.5">
        {news.map((item, i) => (
          <a key={i} href="#" className={`block p-2.5 rounded-lg transition-all duration-200 hover:scale-[1.01] ${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-50'}`}>
            <p className={`text-xs font-semibold leading-snug ${isDark ? 'text-dark-100' : 'text-gray-800'}`}>
              {item.title}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${isDark ? 'bg-accent-primary/15 text-accent-primary' : 'bg-indigo-100 text-indigo-600'}`}>
                {item.tag}
              </span>
              <span className={`text-[10px] flex items-center gap-0.5 ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
                <Clock className="w-2.5 h-2.5" /> {item.time}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Learn crypto section */
function LearnWidget({ isDark }) {
  const articles = [
    { title: 'What is Bitcoin?', emoji: '₿', color: 'bg-orange-500/10 text-orange-400' },
    { title: 'How DeFi Works', emoji: '🏦', color: 'bg-purple-500/10 text-purple-400' },
    { title: 'NFT Basics', emoji: '🎨', color: 'bg-pink-500/10 text-pink-400' },
  ];

  return (
    <div className={`rounded-xl p-4 ${isDark ? 'bg-dark-800/60 border border-dark-700/50' : 'bg-white shadow-sm border border-gray-100'}`}>
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-4 h-4 text-amber-400" />
        <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Learn Crypto</h3>
      </div>
      <div className="space-y-2">
        {articles.map((item, i) => (
          <a key={i} href="#" className={`flex items-center justify-between p-2.5 rounded-lg transition-all duration-200 hover:scale-[1.02] ${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-50'}`}>
            <div className="flex items-center gap-2.5">
              <span className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm ${item.color}`}>{item.emoji}</span>
              <span className={`text-xs font-semibold ${isDark ? 'text-dark-100' : 'text-gray-700'}`}>{item.title}</span>
            </div>
            <ArrowRight className={`w-3.5 h-3.5 ${isDark ? 'text-dark-400' : 'text-gray-300'}`} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
