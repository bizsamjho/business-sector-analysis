import type { EcosystemPlayerGroup } from '../../types/api';

interface EcosystemMapProps {
  groups: EcosystemPlayerGroup[];
}

export function EcosystemMap({ groups }: EcosystemMapProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      {groups.map((group) => (
        <div key={group.group_name} className="info-panel">
          <div style={{ marginBottom: '0.85rem' }}>
            <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>
              Business Archetype
            </div>
            <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>{group.group_name}</h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {group.description}
            </p>
          </div>

          <div className="ecosystem-player-grid">
            {group.players.map((player) => (
              <article key={player.name} className="ecosystem-player-card">
                <span className="tag-chip" style={{ alignSelf: 'flex-start' }}>
                  {player.ownership_type}
                </span>
                <h4 style={{ margin: '0.2rem 0 0', fontSize: '0.96rem' }}>{player.name}</h4>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Focus:</strong> {player.focus_areas}
                </p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {player.notable_strength}
                </p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
