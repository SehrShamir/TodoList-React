import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the todo list items', () => {
  render(<App />);

  expect(screen.getByText('Go to the market')).toBeInTheDocument();
  expect(screen.getByText('Go to the mall')).toBeInTheDocument();
  expect(screen.getByText('Go to the school')).toBeInTheDocument();
});
