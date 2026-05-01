import { memo, useState, useEffect, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ExternalLink, Shield, Zap, Gem, Wallet, BarChart3, Globe, X, ChevronRight, Clock, Users, Star } from 'lucide-react';

const AD_CARDS = [
  {
    id: 'ad-exchange',
    title: 'Trade 500+ Assets',
    desc: 'Zero-fee crypto trading',
    icon: BarChart3,
    gradient: 'from-purple-600/20 to-blue-600/20',
    borderColor: 'border-purple-500/20',
    iconColor: 'text-purple-400',
    cta: 'Trade Now',
    expandedTitle: 'Start Trading Crypto Today',
    expandedDesc: 'Access 500+ trading pairs with zero commission fees. Advanced charting, limit orders, and instant execution.',
    features: ['Zero trading fees', 'Instant deposits', '24/7 support'],
    users: '2.4M+',
    rating: 4.8,
    deal: 'Get $50 bonus on first deposit',
    countdown: true,
  },
  {
    id: 'ad-wallet',
    title: 'Secure Wallet',
    desc: 'Bank-grade security',
    icon: Shield,
    gradient: 'from-cyan-600/20 to-teal-600/20',
    borderColor: 'border-cyan-500/20',
    iconColor: 'text-cyan-400',
    cta: 'Download',
    expandedTitle: 'Your Keys, Your Crypto',
    expandedDesc: 'Multi-chain non-custodial wallet with biometric authentication and hardware wallet support.',
    features: ['Multi-chain support', 'Biometric login', 'Hardware wallet'],
    users: '5.1M+',
    rating: 4.9,
    deal: 'Free premium for 30 days',
    countdown: false,
  },
  {
    id: 'ad-staking',
    title: 'Earn 12% APY',
    desc: 'Stake & earn rewards',
    icon: Gem,
    gradient: 'from-amber-600/20 to-orange-600/20',
    borderColor: 'border-amber-500/20',
    iconColor: 'text-amber-400',
    cta: 'Start Earning',
    expandedTitle: 'Passive Income Made Simple',
    expandedDesc: 'Stake BTC, ETH, SOL and 50+ assets. No lock-up period required. Earn daily rewards.',
    features: ['No lock-up period', 'Daily payouts', 'Auto-compound'],
    users: '890K+',
    rating: 4.7,
    deal: '2% bonus APY for new users',
    countdown: true,
  },
  {
    id: 'ad-defi',
    title: 'DeFi Made Easy',
    desc: 'Swap, lend & borrow',
    icon: Zap,
    gradient: 'from-pink-600/20 to-rose-600/20',
    borderColor: 'border-pink-500/20',
    iconColor: 'text-pink-400',
    cta: 'Explore',
    expandedTitle: 'Access DeFi in One Click',
    expandedDesc: 'Swap tokens across chains, provide liquidity, and borrow against your crypto holdings.',
    features: ['Cross-chain swaps', 'Liquidity pools', 'Flash loans'],
    users: '1.2M+',
    rating: 4.6,
    deal: 'First swap free — no gas fees',
    countdown: false,
  },
  {
    id: 'ad-payments',
    title: 'Pay with Crypto',
    desc: 'Accepted worldwide',
    icon: Wallet,
    gradient: 'from-emerald-600/20 to-green-600/20',
    borderColor: 'border-emerald-500/20',
    iconColor: 'text-emerald-400',
    cta: 'Get Card',
    expandedTitle: 'Spend Crypto Anywhere',
    expandedDesc: 'Virtual & physical crypto debit card accepted at 60M+ merchants worldwide. Up to 5% cashback.',
    features: ['5% cashback', '60M+ merchants', 'Apple Pay ready'],
    users: '3.3M+',
    rating: 4.8,
    deal: 'Free card — no annual fee',
    countdown: false,
  },
  {
    id: 'ad-web3',
    title: 'Web3 Browser',
    desc: 'Explore dApps safely',
    icon: Globe,
    gradient: 'from-indigo-600/20 to-violet-600/20',
    borderColor: 'border-indigo-500/20',
    iconColor: 'text-indigo-400',
    cta: 'Try Free',
    expandedTitle: 'Browse Web3 Securely',
    expandedDesc: 'Built-in dApp browser with phishing protection, ad-blocking, and integrated wallet.',
    features: ['Phishing protection', 'Built-in wallet', 'Ad blocker'],
    users: '720K+',
    rating: 4.5,
    deal: 'Premium features free forever',
    countdown: true,
  },
];

/** Interactive ad card with expand/collapse, countdown, dismiss */
function InteractiveAdCard({ ad, isDark }) {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [countdown, setCountdown] = useState({ h: 5, m: 42, s: 17 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!ad.countdown) return;
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 23, m: 59, s: 59 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [ad.countdown]);

  const handleDismiss = useCallback((e) => {
    e.stopPropagation();
    setDismissed(true);
  }, []);

  if (dismissed) return null;

  return (
    <div
      id={ad.id}
      className={`group relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer
        ${expanded ? 'col-span-1 sm:col-span-2 lg:col-span-3' : ''}
        ${hovered && !expanded ? 'scale-[1.03] shadow-lg z-10' : ''}
        ${isDark
          ? `bg-gradient-to-br ${ad.gradient} border ${ad.borderColor} hover:border-opacity-50`
          : 'bg-white border border-gray-100 shadow-sm hover:shadow-lg'
        }
      `}
      onClick={() => setExpanded(!expanded)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Dismiss button */}
      <button
        onClick={handleDismiss}
        className={`absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 cursor-pointer
          ${isDark ? 'hover:bg-white/10 text-dark-300' : 'hover:bg-gray-100 text-gray-400'}
        `}
        title="Dismiss ad"
      >
        <X className="w-3 h-3" />
      </button>

      {/* Collapsed view */}
      <div className={`p-3.5 ${expanded ? 'pb-0' : ''}`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg shrink-0 transition-transform duration-300 ${hovered ? 'scale-110 rotate-3' : ''} ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
            <ad.icon className={`w-4 h-4 ${ad.iconColor} transition-all duration-300`} />
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {expanded ? ad.expandedTitle : ad.title}
            </p>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
              {expanded ? ad.expandedDesc : ad.desc}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2.5">
          <span className={`text-[10px] font-medium ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
            Sponsored
          </span>
          <span className={`text-xs font-semibold ${ad.iconColor} flex items-center gap-1 transition-all duration-200 ${hovered ? 'gap-2' : ''}`}>
            {ad.cta} <ChevronRight className={`w-3 h-3 transition-transform duration-200 ${expanded ? 'rotate-90' : hovered ? 'translate-x-0.5' : ''}`} />
          </span>
        </div>
      </div>

      {/* Expanded view */}
      {expanded && (
        <div className={`p-3.5 pt-3 border-t mt-2 animate-fade-in ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
          {/* Deal banner */}
          <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-lg mb-3 ${isDark ? 'bg-white/5' : 'bg-amber-50'}`}>
            <div className="flex items-center gap-2">
              <Gem className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className={`text-xs font-semibold ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>{ad.deal}</span>
            </div>
            {ad.countdown && (
              <span className={`text-xs font-mono font-bold ${isDark ? 'text-amber-400' : 'text-amber-600'} flex items-center gap-1 sm:ml-auto`}>
                <Clock className="w-3 h-3" />
                {String(countdown.h).padStart(2, '0')}:{String(countdown.m).padStart(2, '0')}:{String(countdown.s).padStart(2, '0')}
              </span>
            )}
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-3">
            {ad.features.map(f => (
              <span key={f} className={`text-[11px] font-medium px-2 py-1 rounded-full ${isDark ? 'bg-white/5 text-dark-100' : 'bg-gray-100 text-gray-600'}`}>
                ✓ {f}
              </span>
            ))}
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`text-xs flex items-center gap-1 ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
                <Users className="w-3 h-3" /> {ad.users} users
              </span>
              <span className={`text-xs flex items-center gap-1 ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {ad.rating}
              </span>
            </div>
            <a
              href="#"
              onClick={(e) => e.stopPropagation()}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95
                bg-gradient-to-r ${ad.gradient.replace(/\/20/g, '')}
              `}
              style={{ background: `linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))` }}
            >
              {ad.cta} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Hover glow effect */}
      {hovered && !expanded && (
        <div className={`absolute inset-0 pointer-events-none rounded-xl transition-opacity duration-300 ${isDark ? 'bg-gradient-to-br from-white/[0.02] to-transparent' : 'bg-gradient-to-br from-black/[0.01] to-transparent'}`} />
      )}
    </div>
  );
}

/** AdGrid — Row of interactive ad cards */
const AdGrid = memo(function AdGrid({ startIndex = 0, count = 3 }) {
  const { isDark } = useTheme();
  const ads = AD_CARDS.slice(startIndex, startIndex + count);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {ads.map((ad) => (
        <InteractiveAdCard key={ad.id} ad={ad} isDark={isDark} />
      ))}
    </div>
  );
});

/** NativeAd — Inline promo with animated progress and dismiss */
export const NativeAd = memo(function NativeAd() {
  const { isDark } = useTheme();
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => prev >= 100 ? 0 : prev + 0.5);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  if (dismissed) return null;

  return (
    <div
      id="native-ad"
      className={`relative overflow-hidden rounded-xl p-4 transition-all duration-300 hover:scale-[1.01] cursor-pointer group
        ${isDark
          ? 'bg-gradient-to-r from-accent-primary/15 via-dark-700 to-accent-secondary/15 border border-accent-primary/15'
          : 'bg-gradient-to-r from-indigo-50 via-white to-cyan-50 border border-indigo-100'
        }
      `}
    >
      {/* Progress bar (auto-rotate timer) */}
      <div className="absolute bottom-0 left-0 h-0.5 bg-accent-primary/30 transition-all duration-100" style={{ width: `${progress}%` }} />

      {/* Dismiss */}
      <button onClick={() => setDismissed(true)} className={`absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer ${isDark ? 'hover:bg-white/10 text-dark-300' : 'hover:bg-gray-100 text-gray-400'}`}>
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-accent-primary/10 blur-3xl" />
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex-1">
          <span className={`text-[10px] font-semibold uppercase tracking-widest ${isDark ? 'text-accent-secondary' : 'text-indigo-400'}`}>Sponsored</span>
          <h3 className={`text-sm sm:text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            🚀 Earn up to 12% APY on Crypto
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
            Stake BTC, ETH, SOL & 50+ assets. No lock-up. Withdraw anytime.
          </p>
        </div>
        <a href="#" className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-accent-primary text-white text-xs font-semibold hover:bg-accent-primary/80 transition-all hover:scale-105 active:scale-95">
          Learn More <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
});

export { AdGrid };
export default AdGrid;
