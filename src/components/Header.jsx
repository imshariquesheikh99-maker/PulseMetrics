import { memo } from 'react';
import { Sun, Moon, Activity, RefreshCw, Pause, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { formatTimeAgo } from '../utils/formatters';

/**
 * Header — App branding, theme toggle, live polling indicator, and last updated time.
 */
const Header = memo(function Header({ lastUpdated, isPolling, togglePolling, isRefreshing, onRefresh }) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <header className="w-full py-3 sm:py-4 px-3 sm:px-6 lg:px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative">
            <img src="/logo.png" alt="PulseMetrics" className="w-8 h-8 sm:w-12 sm:h-12 drop-shadow-lg" />
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent-secondary animate-pulse-live" />
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight" style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}>
              <span className="bg-gradient-to-r from-cyan-400 via-accent-primary to-pink-500 bg-clip-text text-transparent">
                Pulse
              </span>
              <span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
                Metrics
              </span>
            </h1>
            <p className={`text-[11px] font-medium ${isDark ? 'text-dark-200' : 'text-gray-500'} hidden sm:block tracking-wide`}>
              Real-time market tracker
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Last Updated */}
          {lastUpdated && (
            <span className={`text-xs ${isDark ? 'text-dark-200' : 'text-gray-500'} hidden md:inline`}>
              Updated {formatTimeAgo(lastUpdated)}
            </span>
          )}

          {/* Refresh Button */}
          <button
            id="refresh-btn"
            onClick={onRefresh}
            disabled={isRefreshing}
            className={`p-2 rounded-lg transition-all duration-200 cursor-pointer
              ${isDark
                ? 'hover:bg-dark-600 text-dark-100'
                : 'hover:bg-gray-200 text-gray-600'
              }
              ${isRefreshing ? 'animate-spin' : ''}
            `}
            title="Refresh data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Auto-Poll Toggle */}
          <button
            id="poll-toggle-btn"
            onClick={togglePolling}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer
              ${isPolling
                ? 'bg-accent-primary/20 text-accent-primary'
                : isDark
                  ? 'bg-dark-600 text-dark-200'
                  : 'bg-gray-200 text-gray-500'
              }
            `}
            title={isPolling ? 'Pause auto-refresh' : 'Resume auto-refresh'}
          >
            {isPolling ? (
              <>
                <div className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse-live" />
                <span className="hidden sm:inline">Live</span>
                <Pause className="w-3 h-3" />
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Paused</span>
                <Play className="w-3 h-3" />
              </>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-all duration-300 cursor-pointer
              ${isDark
                ? 'hover:bg-dark-600 text-yellow-400'
                : 'hover:bg-gray-200 text-indigo-600'
              }
            `}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? (
              <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="w-5 h-5 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
});

export default Header;
