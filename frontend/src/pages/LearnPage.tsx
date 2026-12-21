import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Clock,
  Compass,
  Factory,
  Layers,
  Scale,
  Search,
  X,
} from 'lucide-react';
import { ConceptVisual } from '../components/learn/ConceptVisuals';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  LEARN_CATEGORIES,
  findLearnTopic,
  searchLearnTopics,
  type LearnIconKey,
} from '../data/learningCurriculum';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CATEGORY_ICONS: Record<LearnIconKey, typeof Compass> = {
  compass: Compass,
  factory: Factory,
  layers: Layers,
  scale: Scale,
  'bar-chart': BarChart3,
};

function LearnHubView() {
  useDocumentTitle('Learn · Understand the Fundamentals of Business');
  const [query, setQuery] = useState('');
  const searchHits = query.trim() ? searchLearnTopics(query) : [];

  return (
    <div className="lk-hub-wrap explorer-fade-in">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Learn' }]} />

      <header className="lk-hub-head">
        <span className="eyebrow">Business Knowledge Hub</span>
        <h1>Understand the Fundamentals of Business</h1>
        <p className="lk-hub-desc">
          Explore how businesses operate, create value, generate revenue and build profitability.
        </p>

        <div className="lk-search-box" role="search" aria-label="Search learning topics">
          <Search size={17} color="var(--text-muted)" aria-hidden="true" />
          <label htmlFor="learn-topic-search" className="sr-only">
            Search topics and concepts
          </label>
          <input
            id="learn-topic-search"
            type="search"
            placeholder="Search topics or concepts (e.g. profit, manufacturing, EBITDA)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="lk-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {query.trim() ? (
        <section className="lk-search-results" aria-label="Matching topics">
          <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {searchHits.length} matching {searchHits.length === 1 ? 'topic' : 'topics'}
          </div>
          {searchHits.length === 0 ? (
            <div className="info-panel">
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                No topics matched &ldquo;{query}&rdquo;. Try searching for &ldquo;revenue&rdquo;,
                &ldquo;value chain&rdquo;, &ldquo;costs&rdquo;, or &ldquo;working capital&rdquo;.
              </p>
            </div>
          ) : (
            <div className="lk-hit-list">
              {searchHits.map((hit) => (
                <Link key={hit.to} to={hit.to} className="lk-hit-card">
                  <div>
                    <span className="lk-hit-cat">{hit.categoryTitle}</span>
                    <h3>{hit.title}</h3>
                    <p>{hit.summary}</p>
                  </div>
                  <ArrowRight size={16} className="lk-hit-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="lk-category-grid" aria-label="Business learning categories">
          {LEARN_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.iconKey];
            const firstTopic = cat.topics[0];
            const targetUrl = firstTopic ? `/learn/${cat.id}/${firstTopic.id}` : `/learn/${cat.id}`;
            return (
              <Link key={cat.id} to={targetUrl} className="lk-category-card">
                <div className="lk-cat-top">
                  <span className="lk-cat-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="mono-figure lk-topic-count">
                    {cat.topics.length} {cat.topics.length === 1 ? 'topic' : 'topics'}
                  </span>
                </div>
                <h2>{cat.title}</h2>
                <p>{cat.description}</p>
                <span className="lk-cat-cta">
                  Explore Topics <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </section>
      )}
    </div>
  );
}

function LearnArticleView({ categoryId, topicId }: { categoryId: string; topicId?: string }) {
  const match = findLearnTopic(categoryId, topicId);

  useDocumentTitle(
    match ? `${match.topic.title} · ${match.category.title}` : 'Learn · BizSamjho',
  );

  if (!match) {
    return (
      <div className="lk-hub-wrap">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Learn', to: '/learn' }]} />
        <div className="info-panel" style={{ marginTop: '1.5rem' }}>
          <h2>Topic not found</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            We could not find that learning topic. Browse all available business concepts below.
          </p>
          <Link to="/learn" className="btn btn-primary">
            <ArrowLeft size={15} aria-hidden="true" /> Back to Learn
          </Link>
        </div>
      </div>
    );
  }

  const { category, topic, prev, next } = match;

  return (
    <div className="lk-article-wrap explorer-fade-in">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Learn', to: '/learn' },
          { label: category.title, to: `/learn/${category.id}` },
          { label: topic.title },
        ]}
      />

      <div className="lk-reading-layout">
        {/* Left: Compact Topic Navigation (No checkboxes, no progress bars) */}
        <aside className="lk-toc-sidebar" aria-label="Topics navigation">
          <Link to="/learn" className="lk-back-hub">
            <ArrowLeft size={14} aria-hidden="true" /> All learning topics
          </Link>

          <div className="lk-toc-group">
            <div className="lk-toc-heading">{category.title}</div>
            <nav aria-label={`${category.title} topics`} className="lk-toc-list">
              {category.topics.map((item) => {
                const isCurrent = item.id === topic.id;
                return (
                  <Link
                    key={item.id}
                    to={`/learn/${category.id}/${item.id}`}
                    className={`lk-toc-link ${isCurrent ? 'is-active' : ''}`}
                    aria-current={isCurrent ? 'page' : undefined}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="lk-toc-group lk-toc-other">
            <div className="lk-toc-heading">Other Areas</div>
            <nav aria-label="Other learning areas" className="lk-toc-list">
              {LEARN_CATEGORIES.filter((c) => c.id !== category.id).map((other) => (
                <Link
                  key={other.id}
                  to={`/learn/${other.id}`}
                  className="lk-toc-link"
                >
                  {other.title}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right: Clean Visual Knowledge Article */}
        <article className="lk-article explorer-panel-in" key={`${category.id}-${topic.id}`}>
          <header className="lk-article-head">
            <div className="lk-article-meta">
              <span className="lk-cat-eyebrow">{category.title}</span>
              <span className="mono-figure lk-read-time">
                <Clock size={13} aria-hidden="true" /> {topic.readingMinutes} min read
              </span>
            </div>
            <h1>{topic.title}</h1>
            <p className="lk-article-intro">{topic.summary}</p>
          </header>

          {topic.visualKey && <ConceptVisual visualKey={topic.visualKey} />}

          <div className="lk-article-body">
            {topic.sections.map((section) => (
              <section key={section.heading} className="lk-section">
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="lk-clean-bullets">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {topic.example && (
              <section className="lk-callout">
                <div className="eyebrow">Practical Example</div>
                <h3>{topic.example.title}</h3>
                <p>{topic.example.body}</p>
              </section>
            )}

            {topic.industryExample && (
              <section className="lk-callout is-industry">
                <div className="eyebrow">Industry Example</div>
                <h3>{topic.industryExample.title}</h3>
                <p>{topic.industryExample.body}</p>
                {topic.industryExample.link && (
                  <Link to={topic.industryExample.link.to} className="lk-inline-link">
                    {topic.industryExample.link.label} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </section>
            )}

            {topic.keyPoints.length > 0 && (
              <section className="lk-keypoints">
                <h2>Key things to understand</h2>
                <ul className="lk-clean-bullets">
                  {topic.keyPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </section>
            )}

            {topic.relatedLinks.length > 0 && (
              <section className="lk-related">
                <div className="eyebrow" style={{ marginBottom: '0.6rem' }}>
                  Related Concepts
                </div>
                <div className="lk-related-grid">
                  {topic.relatedLinks.map((link) => (
                    <Link key={link.to} to={link.to} className="lk-related-chip">
                      <span>{link.label}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          <nav className="lk-prev-next" aria-label="Previous and next topics">
            {prev ? (
              <Link
                to={`/learn/${prev.categoryId}/${prev.topic.id}`}
                className="lk-pn-link"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>
                  <small>Previous topic</small>
                  <strong>{prev.topic.title}</strong>
                </span>
              </Link>
            ) : (
              <span />
            )}

            {next && (
              <Link
                to={`/learn/${next.categoryId}/${next.topic.id}`}
                className="lk-pn-link is-next"
              >
                <span>
                  <small>Next topic</small>
                  <strong>{next.topic.title}</strong>
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}

export function LearnPage() {
  const { trackId, topicId } = useParams();
  if (!trackId) {
    return <LearnHubView />;
  }
  return <LearnArticleView categoryId={trackId} topicId={topicId} />;
}
