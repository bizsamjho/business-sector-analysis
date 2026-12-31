import {
  BalanceSheetBuilder,
  BusinessModelsShowcase,
  CapexVsOpexLab,
  DemandSupplyLab,
  MarginsVsRoiLab,
  OrderVolumeLab,
  ProfitLayersWaterfall,
  RevenueWaterfallLab,
  SmallVsLargeScaleLab,
} from './FinancialLabs';
import {
  CashConversionCycleScene,
  GlobalTradeWorldMap,
  OnlineGroceryJourney,
  SupplyChainEcosystemScene,
} from './StoryScenes';

interface FundamentalsVisualRouterProps {
  visualKey: string;
  config: Record<string, unknown>;
}

/** Single data-driven visual registry mapping backend visual_key → interactive component. */
export function FundamentalsVisualRouter({ visualKey, config }: FundamentalsVisualRouterProps) {
  switch (visualKey) {
    case 'grocery-journey':
      return <OnlineGroceryJourney config={config} />;
    case 'supply-ecosystem':
      return <SupplyChainEcosystemScene config={config} />;
    case 'business-models':
      return <BusinessModelsShowcase config={config} />;
    case 'revenue-waterfall':
      return <RevenueWaterfallLab config={config} />;
    case 'order-volume':
      return <OrderVolumeLab config={config} />;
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
      return <p className="lk-info-card">The interactive visual for this lesson is unavailable. The written steps and example are still available below the objective.</p>;
  }
}
