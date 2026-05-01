import { memo } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

/**
 * Sparkline — Mini 7-day price chart.
 * Green if price went up, Red if price went down.
 */
const Sparkline = memo(function Sparkline({ data, priceChange, width = 100, height = 32 }) {
  if (!data || data.length === 0) return null;

  const isPositive = priceChange >= 0;
  const color = isPositive ? '#00d4aa' : '#ff4757';

  const chartData = data.map((price, index) => ({
    value: price,
    index,
  }));

  return (
    <div style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
          <defs>
            <linearGradient id={`sparkGrad-${isPositive ? 'up' : 'down'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#sparkGrad-${isPositive ? 'up' : 'down'})`}
            dot={false}
            activeDot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

export default Sparkline;
