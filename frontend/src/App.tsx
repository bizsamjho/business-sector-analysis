import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingCards } from './components/ui/States';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((mod) => ({ default: mod.HomePage })),
);
const SectorsPage = lazy(() =>
  import('./pages/SectorsPage').then((mod) => ({ default: mod.SectorsPage })),
);
const SectorDetailPage = lazy(() =>
  import('./pages/SectorDetailPage').then((mod) => ({ default: mod.SectorDetailPage })),
);
const GlossaryPage = lazy(() =>
  import('./pages/GlossaryPage').then((mod) => ({ default: mod.GlossaryPage })),
);
const MethodologyPage = lazy(() =>
  import('./pages/MethodologyPage').then((mod) => ({ default: mod.MethodologyPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
);
const CompaniesPage = lazy(() =>
  import('./pages/CompaniesPage').then((mod) => ({ default: mod.CompaniesPage })),
);
const CompanyDetailPage = lazy(() =>
  import('./pages/CompanyDetailPage').then((mod) => ({ default: mod.CompanyDetailPage })),
);
const LearnPage = lazy(() =>
  import('./pages/LearnPage').then((mod) => ({ default: mod.LearnPage })),
);
const VisualHubPage = lazy(() =>
  import('./pages/visuals/VisualHubPage').then((mod) => ({ default: mod.VisualHubPage })),
);
const VisualCarStoryPage = lazy(() =>
  import('./pages/visuals/VisualCarStoryPage').then((mod) => ({ default: mod.VisualCarStoryPage })),
);
const ProcessExplorerPage = lazy(() =>
  import('./pages/visuals/ProcessExplorerPage').then((mod) => ({ default: mod.ProcessExplorerPage })),
);
const SimulationLabPage = lazy(() =>
  import('./pages/visuals/SimulationLabPage').then((mod) => ({ default: mod.SimulationLabPage })),
);
const EcosystemExplorerPage = lazy(() =>
  import('./pages/visuals/EcosystemExplorerPage').then((mod) => ({ default: mod.EcosystemExplorerPage })),
);
const TechnicalCutawayPage = lazy(() =>
  import('./pages/visuals/TechnicalCutawayPage').then((mod) => ({ default: mod.TechnicalCutawayPage })),
);
const GovtCapexPage = lazy(() =>
  import('./pages/visuals/GovtCapexPage').then((mod) => ({ default: mod.GovtCapexPage })),
);
const AutomotiveLandingPage = lazy(() =>
  import('./pages/AutomotiveLandingPage').then((mod) => ({
    default: mod.AutomotiveLandingPage,
  })),
);
const BankingLandingPage = lazy(() =>
  import('./pages/BankingLandingPage').then((mod) => ({
    default: mod.BankingLandingPage,
  })),
);
const PharmaceuticalsLandingPage = lazy(() =>
  import('./pages/PharmaceuticalsLandingPage').then((mod) => ({
    default: mod.PharmaceuticalsLandingPage,
  })),
);
const PharmaBusinessModelsPage = lazy(() =>
  import('./pages/PharmaBusinessModelsPage').then((mod) => ({
    default: mod.PharmaBusinessModelsPage,
  })),
);
const EnergyPowerLandingPage = lazy(() =>
  import('./pages/EnergyPowerLandingPage').then((mod) => ({
    default: mod.EnergyPowerLandingPage,
  })),
);
const SectorAtlasPage = lazy(() =>
  import('./pages/visuals/SectorAtlasPage').then((mod) => ({ default: mod.SectorAtlasPage })),
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      // Wait a tick for lazy-loaded routes to mount their section element
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
    return undefined;
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  return (
    <div className="container page-band">
      <LoadingCards count={3} label="Loading page…" />
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/learn"
          element={
            <Suspense fallback={<RouteFallback />}>
              <LearnPage />
            </Suspense>
          }
        />
        <Route
          path="/learn/:trackId"
          element={
            <Suspense fallback={<RouteFallback />}>
              <LearnPage />
            </Suspense>
          }
        />
        <Route
          path="/learn/:trackId/:topicId"
          element={
            <Suspense fallback={<RouteFallback />}>
              <LearnPage />
            </Suspense>
          }
        />
        <Route
          path="/companies"
          element={
            <Suspense fallback={<RouteFallback />}>
              <CompaniesPage />
            </Suspense>
          }
        />
        <Route
          path="/companies/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <CompanyDetailPage />
            </Suspense>
          }
        />
        <Route
          path="/"
          element={
            <Suspense fallback={<RouteFallback />}>
              <HomePage />
            </Suspense>
          }
        />
        <Route
          path="/visuals"
          element={
            <Suspense fallback={<RouteFallback />}>
              <VisualHubPage />
            </Suspense>
          }
        />
        <Route
          path="/visuals/stories"
          element={
            <Suspense fallback={<RouteFallback />}>
              <VisualCarStoryPage />
            </Suspense>
          }
        />
        <Route
          path="/visuals/processes"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProcessExplorerPage />
            </Suspense>
          }
        />
        <Route
          path="/visuals/simulator"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SimulationLabPage />
            </Suspense>
          }
        />
        <Route
          path="/visuals/ecosystems"
          element={
            <Suspense fallback={<RouteFallback />}>
              <EcosystemExplorerPage />
            </Suspense>
          }
        />
        <Route
          path="/visuals/cutaways"
          element={
            <Suspense fallback={<RouteFallback />}>
              <TechnicalCutawayPage />
            </Suspense>
          }
        />
        <Route
          path="/visuals/govt-capex"
          element={
            <Suspense fallback={<RouteFallback />}>
              <GovtCapexPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/automotive"
          element={
            <Suspense fallback={<RouteFallback />}>
              <AutomotiveLandingPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/banking-finance"
          element={
            <Suspense fallback={<RouteFallback />}>
              <BankingLandingPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/pharmaceuticals/business-models"
          element={
            <Suspense fallback={<RouteFallback />}>
              <PharmaBusinessModelsPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/pharmaceuticals"
          element={
            <Suspense fallback={<RouteFallback />}>
              <PharmaceuticalsLandingPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/energy-power"
          element={
            <Suspense fallback={<RouteFallback />}>
              <EnergyPowerLandingPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/atlas"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SectorAtlasPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SectorsPage />
            </Suspense>
          }
        />
        <Route
          path="/sectors/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SectorDetailPage />
            </Suspense>
          }
        />
        <Route
          path="/glossary"
          element={
            <Suspense fallback={<RouteFallback />}>
              <GlossaryPage />
            </Suspense>
          }
        />
        <Route
          path="/methodology"
          element={
            <Suspense fallback={<RouteFallback />}>
              <MethodologyPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <AppRoutes />
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
