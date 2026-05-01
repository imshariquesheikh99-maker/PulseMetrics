import { memo, useState, useMemo, useCallback } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import CryptoRow from './CryptoRow';
import CryptoCard from './CryptoCard';

const SORT_KEYS = {
  rank: 'market_cap_rank',
  name: 'name',
  price: 'current_price',
  change1h: 'price_change_percentage_1h_in_currency',
  change24h: 'price_change_percentage_24h',
  change7d: 'price_change_percentage_7d_in_currency',
  marketCap: 'market_cap',
  volume: 'total_volume',
};

const CryptoTable = memo(function CryptoTable({ data, priceChanges, onCoinClick }) {
  const { isDark } = useTheme();
  const [sortKey, setSortKey] = useState('rank');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = useCallback((key) => {
    if (sortKey === key) {
      setSortAsc(prev => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'rank' || key === 'name');
    }
  }, [sortKey]);

  const sortedData = useMemo(() => {
    const field = SORT_KEYS[sortKey];
    if (!field) return data;
    return [...data].sort((a, b) => {
      let aVal = a[field], bVal = b[field];
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      if (typeof aVal === 'string') {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortAsc ? aVal - bVal : bVal - aVal;
    });
  }, [data, sortKey, sortAsc]);

  const columns = [
    { key: 'rank', label: '#', cls: 'w-12' },
    { key: 'name', label: 'Name', cls: 'text-left' },
    { key: 'price', label: 'Price', cls: 'text-right' },
    { key: 'change1h', label: '1h %', cls: 'text-right hidden xl:table-cell' },
    { key: 'change24h', label: '24h %', cls: 'text-right' },
    { key: 'change7d', label: '7d %', cls: 'text-right hidden lg:table-cell' },
    { key: 'marketCap', label: 'Market Cap', cls: 'text-right hidden lg:table-cell' },
    { key: 'volume', label: 'Volume', cls: 'text-right hidden xl:table-cell' },
    { key: null, label: '7 Days', cls: 'text-right hidden xl:table-cell' },
  ];

  return (
    <>
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full" id="crypto-table">
          <thead>
            <tr className={isDark ? 'border-b border-dark-600' : 'border-b border-gray-200'}>
              {columns.map((col) => (
                <th
                  key={col.label}
                  onClick={col.key ? () => handleSort(col.key) : undefined}
                  className={`py-3 px-3 text-xs font-semibold uppercase tracking-wider ${col.cls} ${isDark ? 'text-dark-300' : 'text-gray-400'} ${col.key ? 'cursor-pointer select-none hover:text-accent-primary transition-colors' : ''}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (sortAsc ? <ChevronUp className="w-3 h-3 text-accent-primary" /> : <ChevronDown className="w-3 h-3 text-accent-primary" />)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((coin, i) => (
              <CryptoRow key={coin.id} coin={coin} rank={coin.market_cap_rank || i + 1} priceChange={priceChanges[coin.id]} onClick={onCoinClick} />
            ))}
          </tbody>
        </table>
      </div>
      <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sortedData.map((coin, i) => (
          <CryptoCard key={coin.id} coin={coin} rank={coin.market_cap_rank || i + 1} priceChange={priceChanges[coin.id]} onClick={onCoinClick} />
        ))}
      </div>
    </>
  );
});

export default CryptoTable;
