import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/Particle', () => () => null);
jest.mock('./components/ScrollToTop', () => () => null);

test('renders Gabriel Carvalho Silva in the portfolio', () => {
  render(<App />);
  expect(screen.getByText(/Gabriel Carvalho Silva/i)).toBeInTheDocument();
});

test('switches the portfolio content to English', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /switch language to english/i }));

  expect(screen.getByText(/hello!/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /mudar idioma para português/i })).toHaveTextContent('PT');
});
