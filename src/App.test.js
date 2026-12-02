import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
});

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

test('renders the FlowPop product route without a fake Play Store link', () => {
  window.history.pushState({}, '', '/apps/flowpop');
  render(<App />);

  expect(screen.getByRole('heading', { name: /two ways to.*find the flow/i })).toBeInTheDocument();
  expect(screen.getByText(/actual flowpop gameplay/i)).toBeInTheDocument();
  expect(screen.getByText(/google play listing in preparation/i)).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /google play/i })).not.toBeInTheDocument();
});

test('publishes FlowPop metadata on the permanent Netlify hostname', () => {
  window.history.pushState({}, '', '/apps/flowpop/terms');
  render(<App />);

  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://portfolio-flowpop.netlify.app/apps/flowpop/terms'
  );
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
    'content',
    'https://portfolio-flowpop.netlify.app/apps/flowpop/terms'
  );
});

test('separates current offline behavior from planned monetization in the privacy policy', () => {
  window.history.pushState({}, '', '/apps/flowpop/privacy');
  render(<App />);

  expect(screen.getByRole('heading', { name: /privacy policy/i })).toBeInTheDocument();
  expect(screen.getByText(/current preview build does not contain admob/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /current application: local data only/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /planned google play billing/i })).toBeInTheDocument();
});

test('publishes package-aware support information and progress limitations', () => {
  window.history.pushState({}, '', '/apps/flowpop/support');
  render(<App />);

  expect(screen.getByRole('heading', { name: /application support/i })).toBeInTheDocument();
  expect(screen.getByText(/package.*com\.flowpop\.game/i)).toBeInTheDocument();
  expect(screen.getByText(/clearing app storage or uninstalling can permanently remove progress/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /email support/i })).toHaveAttribute('href', expect.stringContaining('mailto:'));
});
