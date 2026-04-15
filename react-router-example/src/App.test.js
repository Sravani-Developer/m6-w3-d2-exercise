import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home view', () => {
  render(<App />);
  const headingElement = screen.getByText(/home view/i);
  expect(headingElement).toBeInTheDocument();
});
