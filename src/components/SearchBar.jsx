import { memo, useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * SearchBar — Premium, prominent search bar with glow effects and animations.
 */
const SearchBar = memo(function SearchBar({ value, onChange, resultCount, totalCount }) {
  const { isDark } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <div className="w-full">
      {/* Search container with gradient border glow */}
      <div className={`relative rounded-2xl p-[1px] transition-all duration-500
        ${focused
          ? 'bg-gradient-to-r from-pink-500 via-purple-500 via-accent-primary to-cyan-400 shadow-[0_0_30px_rgba(168,85,247,0.35)]'
          : isDark
            ? 'bg-gradient-to-r from-dark-500 via-dark-400 to-dark-500'
            : 'bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200'
        }
      `}>
        <div className={`relative flex items-center rounded-2xl transition-colors duration-300
          ${isDark
            ? 'bg-gradient-to-r from-dark-700 via-dark-800 to-dark-700'
            : 'bg-gradient-to-r from-indigo-50/80 via-white to-cyan-50/80'
          }
        `}>
          {/* Search icon with pulse on focus */}
          <div className={`pl-3 sm:pl-4 pr-1.5 sm:pr-2 py-3 sm:py-3.5 transition-all duration-300 ${focused ? 'scale-110' : ''}`}>
            <Search className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300
              ${focused
                ? 'text-accent-primary'
                : isDark ? 'text-dark-300' : 'text-gray-400'
              }
            `} />
          </div>

          {/* Input */}
          <input
            id="search-input"
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search coins..."
            className={`flex-1 min-w-0 py-3 sm:py-3.5 pr-2 sm:pr-4 text-sm font-medium bg-transparent outline-none transition-all duration-200
              ${isDark
                ? 'text-white placeholder-dark-300'
                : 'text-gray-900 placeholder-gray-400'
              }
            `}
          />

          {/* Result count badge */}
          {value && (
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full mr-2 animate-fade-in
              ${isDark ? 'bg-accent-primary/15 text-accent-primary' : 'bg-indigo-100 text-indigo-600'}
            `}>
              {resultCount}
            </span>
          )}

          {/* Clear button */}
          {value && (
            <button
              id="search-clear-btn"
              onClick={() => onChange('')}
              className={`p-2 mr-2 rounded-xl transition-all duration-200 cursor-pointer hover:scale-110 active:scale-90
                ${isDark ? 'hover:bg-dark-600 text-dark-200' : 'hover:bg-gray-100 text-gray-400'}
              `}
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Filter icon (decorative) */}
          {!value && (
            <div className={`pr-3 sm:pr-4 pl-1 sm:pl-2`}>
              <div className={`p-1 sm:p-1.5 rounded-lg transition-colors ${isDark ? 'bg-dark-700 text-dark-300' : 'bg-gray-100 text-gray-400'}`}>
                <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search hint / results text */}
      <div className="flex items-center justify-between mt-2 px-1">
        {value ? (
          <p className={`text-xs font-medium animate-fade-in ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>
            Found <span className={`font-bold ${isDark ? 'text-accent-secondary' : 'text-indigo-600'}`}>{resultCount}</span> of {totalCount} assets matching "<span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</span>"
          </p>
        ) : (
          <p className={`text-[11px] sm:text-xs ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
            💡 Try "bitcoin", "eth", or "sol"
          </p>
        )}
        {focused && !value && (
          <span className={`text-[10px] font-medium animate-fade-in ${isDark ? 'text-dark-300' : 'text-gray-400'}`}>
            ESC to close
          </span>
        )}
      </div>
    </div>
  );
});

export default SearchBar;
