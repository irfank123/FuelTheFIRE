import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./stockApi', () => ({
  fetchDailyData: jest.fn().mockResolvedValue([]),
  fetchQuote: jest.fn().mockResolvedValue({ symbol: 'TEST', price: 0 }),
}));

test('renders main sections', () => {
  render(<App />);
  expect(screen.getByText(/Portfolio/i)).toBeInTheDocument();
  expect(screen.getByText(/Wishlist Stocks/i)).toBeInTheDocument();
  expect(screen.getByText(/Monthly Expenses Section/i)).toBeInTheDocument();
});
