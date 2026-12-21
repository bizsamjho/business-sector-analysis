# BizSamjho Frontend

React 19 + Vite 6 + strict TypeScript web client for BizSamjho.

## Structure

```text
src/
  main.tsx               # App entry point & ordered style imports
  App.tsx                # Lazy-loaded routes, ScrollToTop, ErrorBoundary
  styles/
    tokens.css           # Design tokens (WCAG 2.2 AA contrast palette, type, spacing)
    global.css           # Base resets, skip link, focus rings, reduced motion
    components.css       # Header, search modal, footer, badges, tooltips, skeletons
    pages.css            # Home, Sectors, 12-section Detail, Glossary, Methodology, 404
  types/api.ts           # Strict TypeScript mirrors of FastAPI Pydantic schemas
  services/              # Centralized fetch client + domain API wrappers
  hooks/                 # useAsyncData (AbortController + retry), useDocumentTitle
  components/
    layout/              # Layout, Header, SearchOverlay (Ctrl+K), Footer
    ui/                  # Breadcrumbs, ClaimBadge, AudienceToggle, TermTooltip, States
    visuals/             # GridVoltageDiagram, ValueChainFlow, CostStructureVisual, FinancialLensChart
  pages/                 # HomePage, SectorsPage, SectorDetailPage, GlossaryPage, MethodologyPage, NotFoundPage
  test/                  # Vitest + React Testing Library specs
```

## Commands

```bash
npm install
npm run dev        # http://localhost:5173 (proxies /api to http://localhost:8000)
npm run typecheck  # tsc -b --noEmit
npm test           # vitest run
npm run build      # tsc -b && vite build
```
