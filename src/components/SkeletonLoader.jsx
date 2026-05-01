import { memo } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * SkeletonLoader — Animated pulse skeleton rows matching table/card layout.
 */
const SkeletonLoader = memo(function SkeletonLoader({ rows = 10 }) {
  const { isDark } = useTheme();

  const baseColor = isDark ? 'bg-dark-700' : 'bg-gray-200';

  return (
    <div className="space-y-2" role="status" aria-label="Loading market data">
      {/* Desktop skeleton */}
      <div className="hidden md:block">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className={`flex items-center gap-4 px-4 py-4 rounded-lg mb-2 animate-shimmer ${isDark ? 'bg-dark-800' : 'bg-white'}`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {/* Rank */}
            <div className={`w-6 h-4 rounded ${baseColor}`} />
            {/* Logo */}
            <div className={`w-8 h-8 rounded-full ${baseColor}`} />
            {/* Name */}
            <div className="flex-1 space-y-1.5">
              <div className={`w-24 h-4 rounded ${baseColor}`} />
              <div className={`w-12 h-3 rounded ${baseColor}`} />
            </div>
            {/* Price */}
            <div className={`w-20 h-4 rounded ${baseColor}`} />
            {/* 24h Change */}
            <div className={`w-16 h-4 rounded ${baseColor}`} />
            {/* 7d Change */}
            <div className={`w-16 h-4 rounded ${baseColor} hidden lg:block`} />
            {/* Market Cap */}
            <div className={`w-24 h-4 rounded ${baseColor} hidden lg:block`} />
            {/* Sparkline */}
            <div className={`w-24 h-8 rounded ${baseColor} hidden xl:block`} />
          </div>
        ))}
      </div>

      {/* Mobile skeleton */}
      <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className={`glass-card rounded-xl p-4 animate-shimmer`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full ${baseColor}`} />
              <div className="space-y-1.5 flex-1">
                <div className={`w-20 h-4 rounded ${baseColor}`} />
                <div className={`w-10 h-3 rounded ${baseColor}`} />
              </div>
              <div className={`w-6 h-4 rounded ${baseColor}`} />
            </div>
            <div className="flex justify-between items-end">
              <div className={`w-24 h-5 rounded ${baseColor}`} />
              <div className={`w-16 h-4 rounded ${baseColor}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default SkeletonLoader;
