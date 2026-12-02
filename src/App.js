import Portfolio from './components/Portfolio/Portfolio';
import {
  FlowPopPrivacy,
  FlowPopShowcase,
  FlowPopSupport,
  FlowPopTerms,
  PageMeta,
} from './components/FlowPopSite/FlowPopSite';

function PortfolioHome() {
  return (
    <>
      <PageMeta
        title="Alapan Kar | Full Stack Engineer"
        description="Alapan Kar's developer portfolio: production engineering, full-stack products, systems thinking and careful delivery."
        path="/"
      />
      <Portfolio />
    </>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/apps/flowpop') return <FlowPopShowcase />;
  if (path === '/apps/flowpop/privacy') return <FlowPopPrivacy />;
  if (path === '/apps/flowpop/terms') return <FlowPopTerms />;
  if (path === '/apps/flowpop/support') return <FlowPopSupport />;
  return <PortfolioHome />;
}

export default App;
