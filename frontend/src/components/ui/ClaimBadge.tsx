import type { ClaimType } from '../../types/api';

const CLAIM_META: Record<ClaimType, { label: string; description: string }> = {
  fact: {
    label: 'Verified Fact',
    description: 'Established industry mechanics or sourced public framework.',
  },
  calculated: {
    label: 'Calculated',
    description: 'Derived mathematically from disclosed figures.',
  },
  interpretation: {
    label: 'Analyst Interpretation',
    description: 'Reasoned analytical reading based on industry structure.',
  },
  assumption: {
    label: 'Forward Outlook',
    description: 'Directionally plausible trend contingent on future developments.',
  },
  unavailable: {
    label: 'Data Pending',
    description: 'Not published yet until backed by comparable, dated primary sources.',
  },
};

interface ClaimBadgeProps {
  type: ClaimType;
}

export function ClaimBadge({ type }: ClaimBadgeProps) {
  const meta = CLAIM_META[type];
  return (
    <span className={`claim-badge claim-${type}`} title={meta.description}>
      {meta.label}
    </span>
  );
}
