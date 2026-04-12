const express = require('express');
const cors = require('cors');
const yahooFinance = require('yahoo-finance2').default;

const app = express();
const PORT = 5001;

app.use(cors({ origin: 'http://localhost:3000' }));

// Validate stock symbol format (1-5 uppercase letters)
function isValidSymbol(symbol) {
  return /^[A-Z]{1,5}$/.test(symbol);
}

// GET /api/stocks/daily/:symbol — last 14 days of daily closing prices
app.get('/api/stocks/daily/:symbol', async (req, res) => {
  const symbol = req.params.symbol.toUpperCase();

  if (!isValidSymbol(symbol)) {
    return res.status(400).json({ error: 'Invalid stock symbol' });
  }

  try {
    const period1 = new Date();
    period1.setDate(period1.getDate() - 21); // fetch 21 days to ensure 14 trading days

    const result = await yahooFinance.historical(symbol, {
      period1,
      period2: new Date(),
      interval: '1d',
    });

    const data = result.map(entry => ({
      date: entry.date.toISOString().split('T')[0],
      price: entry.close,
    }));

    res.json({ data });
  } catch (error) {
    console.error(`Error fetching daily data for ${symbol}:`, error.message);
    res.status(500).json({ error: `Failed to fetch daily data for ${symbol}` });
  }
});

// GET /api/stocks/quote/:symbol — current price
app.get('/api/stocks/quote/:symbol', async (req, res) => {
  const symbol = req.params.symbol.toUpperCase();

  if (!isValidSymbol(symbol)) {
    return res.status(400).json({ error: 'Invalid stock symbol' });
  }

  try {
    const quote = await yahooFinance.quote(symbol);

    res.json({
      symbol: quote.symbol,
      price: quote.regularMarketPrice,
    });
  } catch (error) {
    console.error(`Error fetching quote for ${symbol}:`, error.message);
    res.status(500).json({ error: `Failed to fetch quote for ${symbol}` });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
