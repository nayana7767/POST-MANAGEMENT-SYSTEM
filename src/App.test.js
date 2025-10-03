import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Posts heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Posts/i);
  expect(headingElement).toBeInTheDocument();
});
