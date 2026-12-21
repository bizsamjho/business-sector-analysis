import type { ReactNode } from 'react';
import { GridVoltageDiagram } from '../visuals/GridVoltageDiagram';

/** Registry mapping backend `visual_key` values to bespoke industry diagrams.
 * Adding a new industry diagram (e.g. EV powertrain, bank balance sheet, solar grid)
 * requires registering one entry here without editing SectorDetailPage.
 */
const VISUAL_REGISTRY: Record<string, () => ReactNode> = {
  transformer_grid: () => <GridVoltageDiagram />,
};

export function renderIndustryVisual(visualKey?: string | null): ReactNode {
  if (!visualKey) return null;
  const renderer = VISUAL_REGISTRY[visualKey];
  return renderer ? renderer() : null;
}
