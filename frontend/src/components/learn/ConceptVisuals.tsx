import type { ConceptVisualKey } from '../../data/learningCurriculum';
import type { FundamentalVisualKey } from '../../data/businessFundamentalsData';
import {
  INDUSTRY_CLASSIFICATION_TREE,
  MANUFACTURING_STAGES,
  MONEY_FLOW_STAGES,
  SUPPLY_CHAIN_PARTICIPANTS,
  WORKING_CAPITAL_STAGES,
} from '../../data/learnVisuals';
import {
  FixedVariableInteractive,
  MarginBridgeInteractive,
  RevenueProfitVisualizer,
  ThreeStatementsMap,
} from './FinancialVisuals';
import {
  BalanceSheetExplorer,
  BusinessModelsVisual,
  CapexOpexVisual,
  CompetitionScaleVisual,
  GlobalTradeFlowVisual,
  MarginsRoiVisual,
  SupplyDemandChart,
} from './FundamentalsVisuals';
import { InteractiveEcosystemFlow } from './InteractiveEcosystemFlow';
import { InteractiveIndustryTreeMini } from './InteractiveIndustryTreeMini';
import { ProcessFlowDiagram } from './ProcessFlowDiagram';

interface ConceptVisualProps {
  visualKey: ConceptVisualKey | FundamentalVisualKey;
}

function ValueVsSupplyComparison() {
  return (
    <figure className="lk-visual-card" aria-label="Supply Chain vs Value Chain comparison">
      <div className="lk-visual-head">
        <span className="eyebrow">Supply Chain vs. Value Chain</span>
        <span className="claim-badge claim-fact">Concept Comparison</span>
      </div>
      <div className="two-col-grid">
        <div className="lk-compare-box">
          <h4>Supply Chain</h4>
          <p className="lk-compare-sub">Focus: Physical flow &amp; reliability</p>
          <ul className="clean-list">
            <li>Sourcing raw materials on time</li>
            <li>Transporting parts between factories</li>
            <li>Managing warehouse inventory</li>
            <li>Delivering finished goods to buyers</li>
          </ul>
        </div>
        <div className="lk-compare-box is-accent">
          <h4>Value Chain</h4>
          <p className="lk-compare-sub">Focus: Value added &amp; profit capture</p>
          <ul className="clean-list">
            <li>Engineering &amp; product design</li>
            <li>Specialized manufacturing &amp; testing</li>
            <li>Brand trust &amp; customer approvals</li>
            <li>After-sales service &amp; maintenance</li>
          </ul>
        </div>
      </div>
      <figcaption className="lk-visual-caption">
        A company can have an efficient supply chain yet earn thin margins if little unique value is added.
      </figcaption>
    </figure>
  );
}

export function ConceptVisual({ visualKey }: ConceptVisualProps) {
  switch (visualKey) {
    case 'money-flow':
      return (
        <ProcessFlowDiagram
          title="How Does a Business Make Money? · Select any stage"
          caption="Click any stage above (or use Prev / Next) to trace how inputs become customer value, sales revenue, expenses, and profit."
          stages={MONEY_FLOW_STAGES}
        />
      );
    case 'supply-chain-ecosystem':
      return (
        <InteractiveEcosystemFlow
          title="Suppliers, Manufacturers & Customers · Select any participant"
          caption="Explore how upstream suppliers, core manufacturers, distributors, retailers, and end customers depend on one another."
          participants={SUPPLY_CHAIN_PARTICIPANTS}
        />
      );
    case 'revenue-profit-calc':
      return <RevenueProfitVisualizer />;
    case 'manufacturing-flow':
      return (
        <ProcessFlowDiagram
          title="How a Manufacturing Business Works · Select any stage"
          caption="Follow physical materials through manufacturing, mandatory quality gates, distribution, and customer use."
          stages={MANUFACTURING_STAGES}
        />
      );
    case 'value-vs-supply':
      return <ValueVsSupplyComparison />;
    case 'industry-hierarchy':
      return <InteractiveIndustryTreeMini root={INDUSTRY_CLASSIFICATION_TREE} />;
    case 'fixed-variable-costs':
      return <FixedVariableInteractive />;
    case 'margin-bridge':
      return (
        <div className="lk-stacked-visuals">
          <MarginBridgeInteractive />
          <ThreeStatementsMap />
        </div>
      );
    case 'working-capital-cycle':
      return (
        <ProcessFlowDiagram
          title="Working Capital & Cash Conversion Cycle · Select any stage"
          caption="Follow cash leaving to pay suppliers, moving through inventory and receivables, and returning as bank cash."
          stages={WORKING_CAPITAL_STAGES}
        />
      );
    case 'assets-liabilities-equity':
      return <BalanceSheetExplorer />;
    case 'demand-supply-pricing':
      return <SupplyDemandChart />;
    case 'business-models-revenue':
      return <BusinessModelsVisual />;
    case 'competition-scale':
      return <CompetitionScaleVisual />;
    case 'imports-exports-supply-chains':
      return <GlobalTradeFlowVisual />;
    case 'capex-vs-opex':
      return <CapexOpexVisual />;
    case 'margins-profitability-roi':
      return <MarginsRoiVisual />;
    default:
      return null;
  }
}
