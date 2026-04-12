import React, { useEffect, useState } from 'react';
import { fetchQuote } from './stockApi';

function Investments() {
  const [wishlistStocks] = useState(['EXP', 'OXY']);
  const [wishlistDetails, setWishlistDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch current price for wishlist stocks
  useEffect(() => {
    const fetchWishlistData = async () => {
      const results = {};
      const failed = [];

      for (const stock of wishlistStocks) {
        try {
          const quote = await fetchQuote(stock);
          results[stock] = {
            price: quote.price.toFixed(2),
          };
        } catch (err) {
          console.error(`Error fetching data for ${stock}:`, err);
          failed.push(stock);
        }
      }

      if (failed.length > 0) {
        setError(`Failed to fetch data for: ${failed.join(', ')}`);
      }
      setWishlistDetails(results);
      setLoading(false);
    };

    fetchWishlistData();
  }, [wishlistStocks]);

  return (
    <div>
      <h2>Wishlist Stocks</h2>
      {error && <p>{error}</p>}
      {loading ? (
        <p>Loading wishlist data...</p>
      ) : (
        <ul>
          {wishlistStocks.map(stock => (
            <li key={stock}>
              {stock} - Current Price: ${wishlistDetails[stock]?.price || 'N/A'}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Investments;
