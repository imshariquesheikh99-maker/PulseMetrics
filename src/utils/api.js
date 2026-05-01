const BASE_URL = 'https://api.coingecko.com/api/v3';

// Users can set their own CoinGecko API key here for higher rate limits
// Get a free key at: https://www.coingecko.com/en/api/pricing
const API_KEY = '';

/**
 * Generic fetch wrapper with retry logic and error normalization.
 */
async function fetchWithRetry(url, retries = 1, delay = 3000) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const headers = {};
      if (API_KEY) {
        headers['x-cg-demo-api-key'] = API_KEY;
      }

      const response = await fetch(url, { headers });

      if (response.status === 429) {
        if (attempt < retries) {
          await new Promise(resolve => setTimeout(resolve, delay * (attempt + 1)));
          continue;
        }
        throw new Error('RATE_LIMIT');
      }

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (attempt < retries && error.message !== 'RATE_LIMIT') {
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
}

/**
 * Fetch top cryptocurrencies by market cap.
 */
export async function fetchMarketData(page = 1, perPage = 50, currency = 'usd') {
  const params = new URLSearchParams({
    vs_currency: currency,
    order: 'market_cap_desc',
    per_page: perPage.toString(),
    page: page.toString(),
    sparkline: 'true',
    price_change_percentage: '1h,24h,7d',
    locale: 'en',
  });

  return fetchWithRetry(`${BASE_URL}/coins/markets?${params}`);
}

/**
 * Fetch global market data.
 */
export async function fetchGlobalData() {
  const data = await fetchWithRetry(`${BASE_URL}/global`);
  return data.data;
}

/**
 * Fetch detailed data for a single coin.
 */
export async function fetchCoinDetail(id) {
  const params = new URLSearchParams({
    localization: 'false',
    tickers: 'false',
    market_data: 'true',
    community_data: 'false',
    developer_data: 'false',
    sparkline: 'true',
  });

  return fetchWithRetry(`${BASE_URL}/coins/${id}?${params}`);
}
