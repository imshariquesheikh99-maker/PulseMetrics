import { memo } from 'react';
import { AlertTriangle, RefreshCw, WifiOff } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * ErrorState — Friendly error display with retry button.
 * Special messaging for rate limit (429) errors.
 */
const ErrorState = memo(function ErrorState({ error, onRetry }) {
  const { isDark } = useTheme();
  const isRateLimit = error?.toLowerCase().includes('rate limit');

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      <div className={`p-4 rounded-2xl mb-4 ${isRateLimit ? 'bg-yellow-500/10' : 'bg-loss/10'}`}>
        {isRateLimit ? (
          <WifiOff className="w-10 h-10 text-yellow-500" />
        ) : (
          <AlertTriangle className="w-10 h-10 text-loss" />
        )}
      </div>

      <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {isRateLimit ? 'Rate Limit Reached' : 'Something Went Wrong'}
      </h3>

      <p className={`text-sm text-center max-w-md mb-6 ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
        {isRateLimit
          ? 'CoinGecko\'s free API has request limits. Please wait a moment before trying again.'
          : error || 'Failed to load market data. Please check your connection and try again.'
        }
      </p>

      <button
        id="retry-btn"
        onClick={onRetry}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary hover:bg-accent-primary/80 text-white font-medium text-sm transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  );
});

export default ErrorState;
