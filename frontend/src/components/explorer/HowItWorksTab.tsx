import type { AudienceMode, GlossaryTerm, SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { ExpandableCard } from '../ui/ExpandableCard';
import { TermTooltip } from '../ui/TermTooltip';
import { FollowTheProduct } from '../visuals/FollowTheProduct';
import { ManufacturingProcessFlow } from '../visuals/ManufacturingProcessFlow';
import { TransformerCutawayDiagram } from '../visuals/TransformerCutawayDiagram';
import { TransformerTypesTable } from '../visuals/TransformerTypesTable';
import { renderIndustryVisual } from './visualRegistry';

interface HowItWorksTabProps {
  sector: SectorDetail;
  audience: AudienceMode;
  glossaryBySlug: Record<string, GlossaryTerm>;
}

export function HowItWorksTab({ sector, audience, glossaryBySlug }: HowItWorksTabProps) {
  const analysis = sector.analysis;
  const industryVisual = renderIndustryVisual(analysis.visual_key);

  return (
    <div role="tabpanel" aria-label="How It Works" className="explorer-stack">
      <section id="how-it-works">
        <div className="guide-section-head">
          <div>
            <div className="eyebrow">01 / Operating Mechanics</div>
            <h2>How It Works</h2>
          </div>
          <ClaimBadge type="fact" />
        </div>
        <p className="guide-lead">
          {analysis.how_it_works}{' '}
          {glossaryBySlug['step-up-step-down'] && (
            <TermTooltip
              label="Step-Up vs. Step-Down"
              term={glossaryBySlug['step-up-step-down']}
            />
          )}
        </p>

        {industryVisual}

        {(analysis.how_it_works_steps?.length ?? 0) > 0 && (
          <ExpandableCard
            title="Step-by-step operating principle"
            subtitle="Expand to follow each stage of the technical flow"
            defaultOpen={audience === 'analyst'}
          >
            <ol className="step-list" style={{ marginTop: 0 }}>
              {analysis.how_it_works_steps?.map((step, i) => (
                <li className="step-item" key={step}>
                  <span className="step-badge" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </ExpandableCard>
        )}
      </section>

      {(analysis.product_journey?.length ?? 0) > 0 && (
        <section id="follow-the-product" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">02 / End-to-End Product Journey</div>
              <h2>Follow the Product</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>
          <FollowTheProduct stages={analysis.product_journey ?? []} />
        </section>
      )}

      {(analysis.components?.length ?? 0) > 0 && (
        <section id="components" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">02 / Architecture Cutaway</div>
              <h2>Components &amp; Architecture</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>
          <TransformerCutawayDiagram components={analysis.components ?? []} audience={audience} />
        </section>
      )}

      {(analysis.transformer_types?.length ?? 0) > 0 && (
        <section id="transformer-types" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">03 / Side-by-Side Comparison</div>
              <h2>Product Types Comparison</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>
          <TransformerTypesTable items={analysis.transformer_types ?? []} audience={audience} />
        </section>
      )}

      {(analysis.manufacturing_process?.length ?? 0) > 0 && (
        <section id="manufacturing-process" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">04 / Factory Process &amp; Testing</div>
              <h2>Manufacturing Process &amp; Standards</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>
          <ManufacturingProcessFlow
            stages={analysis.manufacturing_process ?? []}
            tests={analysis.testing_standards ?? []}
            audience={audience}
          />
        </section>
      )}
    </div>
  );
}
