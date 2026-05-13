import { render, screen } from '@testing-library/react';
import { App } from './App';

test('renders app navigation', () => {
  render(<App />);
  const navElement = screen.getByText(/Új sakkozó/i);
  expect(navElement).toBeInTheDocument();
});