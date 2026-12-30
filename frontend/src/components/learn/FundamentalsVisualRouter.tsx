import {
  BalanceSheetBuilder,
  BakeryVolumeLab,
  BusinessModelsShowcase,
  CapexVsOpexLab,
  DemandSupplyLab,
  MarginsVsRoiLab,
  ProfitLayersWaterfall,
  RevenueWaterfallLab,
  SmallVsLargeScaleLab,
} from './FinancialLabs';
import {
  BakeryValueJourney,
  CashConversionCycleScene,
  GlobalTradeWorldMap,
  SupplyChainEcosystemScene,
} from './StoryScenes';

interface FundamentalsVisualRouterProps {
  visualKey: string;
  config: Record<string, unknown>;
}

/** Single data-driven visual registry mapping backend visual_key → interactive component. */
export function FundamentalsVisualRouter({ visualKey, config }: FundamentalsVisualRouterProps) {
  switch (visualKey) {
    case 'bakery-journey':
      return <BakeryValueJourney config={config} />;
    case 'supply-ecosystem':
      return <SupplyChainEcosystemScene config={config} />;
    case 'business-models':
      return <BusinessModelsShowcase config={config} />;
    case 'revenue-waterfall':
      return <RevenueWaterfallLab config={config} />;
    case 'bakery-volume':
      return <BakeryVolumeLab config={config} />;
    case 'profit-waterfall':
      return <ProfitLayersWaterfall config={config} />;
    case 'balance-builder':
      return <BalanceSheetBuilder config={config} />;
    case 'cash-cycle':
      return <CashConversionCycleScene config={config} />;
    case 'demand-supply-lab':
      return <DemandSupplyLab config={config} />;
    case 'scale-duel':
      return <SmallVsLargeScaleLab config={config} />;
    case 'global-world-map':
      return <GlobalTradeWorldMap config={config} />;
    case 'capex-opex-lab':
      return <CapexVsOpexLab config={config} />;
    case 'margins-roi-duel':
      return <MarginsVsRoiLab config={config} />;
    default:
      return null;
  }
}
