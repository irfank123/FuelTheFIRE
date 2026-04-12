export async function fetchDailyData(symbol) {
  const response = await fetch(`/api/stocks/daily/${encodeURIComponent(symbol)}`);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Failed to fetch daily data for ${symbol}`);
  }

  const { data } = await response.json();
  return data;
}

export async function fetchQuote(symbol) {
  const response = await fetch(`/api/stocks/quote/${encodeURIComponent(symbol)}`);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Failed to fetch quote for ${symbol}`);
  }

  return await response.json();
}
