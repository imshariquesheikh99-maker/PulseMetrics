import { useState, useMemo, useCallback } from 'react';
import { Info } from 'lucide-react';
import { useTheme } from './context/ThemeContext';
import { useCryptoData } from './hooks/useCryptoData';
import { useDebounce } from './hooks/useDebounce';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import StatsBar from './components/StatsBar';
import CryptoTable from './components/CryptoTable';
import DetailDrawer from './components/DetailDrawer';
import SkeletonLoader from './components/SkeletonLoader';
import ErrorState from './components/ErrorState';
import TrendingTicker from './components/TrendingTicker';
import TopMovers from './components/TopMovers';
import { AdGrid, NativeAd } from './components/AdBanner';
import Sidebar from './components/Sidebar';

function App() {
  const { isDark } = useTheme();
  const {
    data, globalData, loading, error,
    lastUpdated, isPolling, togglePolling,
    isRefreshing, refresh, priceChanges, isUsingMockData,
  } = useCryptoData(50);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredData = useMemo(() => {
    if (!debouncedSearch.trim()) return data;
    const q = debouncedSearch.toLowerCase();
    return data.filter(coin =>
      coin.name.toLowerCase().includes(q) ||
      coin.symbol.toLowerCase().includes(q)
    );
  }, [data, debouncedSearch]);

  const handleCoinClick = useCallback((coin) => {
    setSelectedCoin(coin);
    setDrawerOpen(true);
  }, []);

  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedCoin(null), 300);
  }, []);

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      {/* Animated background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <div className="relative z-10">
        <Header
          lastUpdated={lastUpdated}
          isPolling={isPolling}
          togglePolling={togglePolling}
          isRefreshing={isRefreshing}
          onRefresh={refresh}
        />

        {/* Trending Ticker */}
        {!loading && data.length > 0 && (
          <TrendingTicker data={data} />
        )}

        <main className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 pb-12 pt-4 sm:pt-6 w-full overflow-hidden">
          {/* Demo data banner */}
          {isUsingMockData && (
            <div className={`flex items-start sm:items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl mb-4 sm:mb-5 text-xs sm:text-sm font-medium animate-fade-in ${isDark ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-amber-50 text-amber-700 border border-amber-200'}`} id="demo-banner">
              <Info className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
              <span>Showing demo data — API rate limit reached. Will auto-refresh.</span>
            </div>
          )}

          {/* Error toast */}
          {error && !loading && data.length > 0 && (
            <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl mb-5 text-sm font-medium animate-fade-in ${isDark ? 'bg-dark-700 text-dark-200' : 'bg-gray-100 text-gray-500'}`}>
              <Info className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Search — full width above two-column layout */}
          <section id="search-section" className="mb-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              resultCount={filteredData.length}
              totalCount={data.length}
            />
            {isRefreshing && (
              <div className="text-center mt-2">
                <span className={`text-xs font-medium ${isDark ? 'text-accent-secondary' : 'text-indigo-500'} animate-pulse`}>
                  Refreshing...
                </span>
              </div>
            )}
          </section>

          {/* === Full-width two-column layout === */}
          <div className="flex gap-4 sm:gap-6 items-start">

            {/* Left: Main Content */}
            <div className="flex-1 min-w-0 space-y-6">
              {/* Stats */}
              <section id="global-stats">
                <StatsBar globalData={globalData} />
              </section>

              {/* Ad Grid 1 */}
              <section id="ad-grid-1">
                <AdGrid startIndex={0} count={3} />
              </section>

              {/* Top Gainers & Losers */}
              {!loading && data.length > 0 && (
                <section id="top-movers">
                  <TopMovers data={data} onCoinClick={handleCoinClick} />
                </section>
              )}

              {/* Crypto Table */}
              <section id="market-data">
                {loading ? (
                  <SkeletonLoader rows={10} />
                ) : data.length === 0 && error ? (
                  <ErrorState error={error} onRetry={refresh} />
                ) : filteredData.length === 0 ? (
                  <div className="flex flex-col items-center py-16">
                    <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>No results found</p>
                    <p className={`text-sm ${isDark ? 'text-dark-200' : 'text-gray-500'}`}>Try a different search term</p>
                  </div>
                ) : (
                  <div className={`rounded-xl overflow-hidden ${isDark ? 'bg-dark-800/50' : 'bg-white shadow-sm'}`}>
                    <CryptoTable data={filteredData} priceChanges={priceChanges} onCoinClick={handleCoinClick} />
                  </div>
                )}
              </section>

              {/* Native Ad */}
              {!loading && data.length > 0 && (
                <section id="ad-native">
                  <NativeAd />
                </section>
              )}

              {/* Ad Grid 2 */}
              <section id="ad-grid-2">
                <AdGrid startIndex={3} count={3} />
              </section>
            </div>

            {/* Right: Sidebar — spans full height */}
            {!loading && data.length > 0 && (
              <div className="hidden xl:block w-[280px] shrink-0">
                <div className="sticky top-4">
                  <Sidebar data={data} onCoinClick={handleCoinClick} />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className={`mt-8 pt-6 text-center text-xs ${isDark ? 'text-dark-300 border-t border-dark-700' : 'text-gray-400 border-t border-gray-200'}`}>
            <p className="mb-1">Powered by <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline">CoinGecko API</a> · Data refreshes every 60s</p>
            <p className={`${isDark ? 'text-dark-400' : 'text-gray-300'}`}>© 2025 PulseMetrics. All rights reserved.</p>
          </footer>
        </main>
      </div>

      <DetailDrawer coin={selectedCoin} isOpen={drawerOpen} onClose={handleDrawerClose} />
    </div>
  );
}

export default App;
