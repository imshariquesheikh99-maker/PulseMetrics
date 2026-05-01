import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchMarketData, fetchGlobalData } from '../utils/api';
import { MOCK_MARKET_DATA, MOCK_GLOBAL_DATA } from '../utils/mockData';

const POLL_INTERVAL = 60000; // 60 seconds

/**
 * Custom hook for fetching and managing cryptocurrency market data.
 * Falls back to mock data when API is rate-limited.
 */
export function useCryptoData(perPage = 50) {
  const [data, setData] = useState([]);
  const [globalData, setGlobalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [page, setPage] = useState(1);
  const [isPolling, setIsPolling] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isUsingMockData, setIsUsingMockData] = useState(false);
  const prevDataRef = useRef(new Map());
  const [priceChanges, setPriceChanges] = useState({});

  const loadMockData = useCallback(() => {
    setData(MOCK_MARKET_DATA);
    setGlobalData(MOCK_GLOBAL_DATA);
    setIsUsingMockData(true);
    setLastUpdated(new Date());
    setError(null);
  }, []);

  const fetchData = useCallback(async (isInitial = false) => {
    try {
      if (isInitial) setLoading(true);
      else setIsRefreshing(true);
      setError(null);

      const [marketData, global] = await Promise.all([
        fetchMarketData(page, perPage),
        fetchGlobalData(),
      ]);

      // Detect price changes for flash animation
      const changes = {};
      const prevMap = prevDataRef.current;
      marketData.forEach(coin => {
        const prev = prevMap.get(coin.id);
        if (prev && prev !== coin.current_price) {
          changes[coin.id] = coin.current_price > prev ? 'up' : 'down';
        }
      });

      const newMap = new Map();
      marketData.forEach(coin => newMap.set(coin.id, coin.current_price));
      prevDataRef.current = newMap;

      setPriceChanges(changes);
      setData(marketData);
      setGlobalData(global);
      setIsUsingMockData(false);
      setLastUpdated(new Date());

      if (Object.keys(changes).length > 0) {
        setTimeout(() => setPriceChanges({}), 1000);
      }
    } catch (err) {
      // On first load failure, fall back to mock data
      if (isInitial || data.length === 0) {
        loadMockData();
      } else {
        // On refresh failure, keep existing data but show subtle error
        setError(err.message === 'RATE_LIMIT'
          ? 'Rate limited — using cached data'
          : 'Refresh failed — using cached data');
        // Clear error after 5 seconds
        setTimeout(() => setError(null), 5000);
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [page, perPage, data.length, loadMockData]);

  useEffect(() => { fetchData(true); }, [fetchData]);

  useEffect(() => {
    if (!isPolling) return;
    const interval = setInterval(() => fetchData(false), POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [isPolling, fetchData]);

  const refresh = useCallback(() => fetchData(false), [fetchData]);
  const togglePolling = useCallback(() => setIsPolling(prev => !prev), []);

  return {
    data, globalData, loading, error, lastUpdated,
    page, setPage, isPolling, togglePolling,
    isRefreshing, refresh, priceChanges, isUsingMockData,
  };
}
