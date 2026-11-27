import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the engineering identity', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /i build.*i investigate.*i engineer.*i deliver/i })).toBeInTheDocument();
});

test('explores each architecture scenario and its component details', () => {
  render(<App />);

  const explorer = screen.getByRole('region', { name: /inside the systems/i });
  expect(within(explorer).getByRole('heading', { name: /inside the systems/i })).toBeInTheDocument();
  expect(within(explorer).getAllByRole('tab')).toHaveLength(4);
  expect(within(explorer).getByRole('heading', { name: /horizontal scaling amplified/i })).toBeInTheDocument();

  fireEvent.click(within(explorer).getByRole('tab', { name: /distributed ai architecture/i }));
  expect(within(explorer).getByRole('heading', { name: /turning unstructured feedback/i })).toBeInTheDocument();

  fireEvent.click(within(explorer).getByRole('button', { name: /google cloud pub\/sub/i }));
  expect(within(explorer).getByText(/request serving and ai processing have different latency/i)).toBeInTheDocument();

  fireEvent.click(within(explorer).getByRole('tab', { name: /payment.*integrity/i }));
  fireEvent.click(within(explorer).getByRole('button', { name: /webhook recovery/i }));
  expect(within(explorer).getByText(/webhook-driven recovery target/i)).toBeInTheDocument();
  expect(within(explorer).getByText(/delayed or duplicate webhooks/i)).toBeInTheDocument();
});

test('opens and closes the evidence-backed shipping workflow', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /see how i ship software/i }));
  const dialog = screen.getByRole('dialog', { name: /how i ship software/i });
  expect(within(dialog).getByText(/trace the behavior/i)).toBeInTheDocument();
  expect(within(dialog).getByText(/5\.22 mb.*43 kb/i)).toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('button', { name: /close how i ship/i }));
  expect(screen.queryByRole('dialog', { name: /how i ship software/i })).not.toBeInTheDocument();
});

test('presents the product walkthrough inline without an unavailable external destination', () => {
  render(<App />);

  expect(screen.getByRole('button', { name: /watch the 2:25 product demo/i })).toBeInTheDocument();
  const demo = screen.getByLabelText(/spotyouridea product demonstration/i);
  expect(demo.querySelector('source')).toHaveAttribute('src', '/media/spot-your-idea-demo.mp4');
  expect(screen.queryByRole('link', { name: /open live product/i })).not.toBeInTheDocument();
});
