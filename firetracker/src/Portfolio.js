import React, { useEffect, useState } from 'react';
import { fetchDailyData } from './stockApi';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Portfolio() {
  const [stocks] = useState(['VTI', 'AMZN']);
  const [selectedStock, setSelectedStock] = useState(null);
  const [stockData, setStockData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stockDetails, setStockDetails] = useState({});

  // Fetches percentage change and price for all stocks in the list
  useEffect(() => {
    const fetchAllStockData = async () => {
      const results = {};
      for (const stock of stocks) {
        try {
          const data = await fetchDailyData(stock);
          const last14Days = data.slice(-14);

          if (last14Days.length >= 2) {
            const firstPrice = last14Days[0].price;
            const lastPrice = last14Days[last14Days.length - 1].price;
            const percentageChange = ((lastPrice - firstPrice) / firstPrice) * 100;

            results[stock] = {
              price: lastPrice.toFixed(2),
              percentageChange: percentageChange.toFixed(2),
            };
          }
        } catch (error) {
          console.error(`Error fetching data for ${stock}:`, error);
        }
      }
      setStockDetails(results);
    };

    fetchAllStockData();
  }, [stocks]);

  // Fetches and shows the chart for the selected stock
  const handleStockClick = async (stock) => {
    setLoading(true);
    setError(null);
    setSelectedStock(stock);

    try {
      const data = await fetchDailyData(stock);
      const last14Days = data.slice(-14);
      setStockData(last14Days);
    } catch (error) {
      setError('Failed to fetch stock data.');
    }
    setLoading(false);
  };

  // Prepare chart data
  const chartData = {
    labels: stockData.map((d) => d.date),
    datasets: [
      {
        label: `${selectedStock} Stock Price ($)`,
        data: stockData.map((d) => d.price),
        borderColor: 'rgba(75, 192, 192, 1)',
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `${selectedStock} Stock Price Over Last 14 Days`,
      },
    },
  };

  return (
    <div>
      <h2>Portfolio</h2>
      <p>Click on any stock below to see its price graph for the last 14 days.</p>
      <ul>
        {stocks.map(stock => (
          <li key={stock} onClick={() => handleStockClick(stock)} style={{ cursor: 'pointer' }}>
            {stock} - Price: ${stockDetails[stock]?.price || 'Loading...'},
            Change: {stockDetails[stock]?.percentageChange || 'Loading...'}%
          </li>
        ))}
      </ul>

      {selectedStock && (
        <div>
          {loading ? (
            <p>Loading chart for {selectedStock}...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <Line data={chartData} options={chartOptions} />
          )}
        </div>
      )}
    </div>
  );
}

export default Portfolio;
