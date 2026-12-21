import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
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

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
    }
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
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
