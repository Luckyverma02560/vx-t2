// =============================================================================
// PROVIDERS PAGE - CineHD.cc style grid of streaming platforms
// =============================================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ExternalLink, Play } from 'lucide-react';
import { streamingProviders } from '../data/movies';

type Category = 'all' | 'streaming' | 'premium' | 'free';

const categoryLabels: Record<Category, string> = {
  all: 'All Providers',
  streaming: 'Streaming',
  premium: 'Premium',
  free: 'Free',
};

export default function ProvidersPage() {
  const [activeTab, setActiveTab] = useState<Category>('all');
  const navigate = useNavigate();

  const filtered = activeTab === 'all'
    ? streamingProviders
    : streamingProviders.filter(p => p.category === activeTab);

  const tabs: Category[] = ['all', 'streaming', 'premium', 'free'];
  const wallProviders = Array.from({ length: 22 }).flatMap((_, i) =>
    streamingProviders.map((provider) => ({ ...provider, key: `${provider.id}-${i}` }))
  );

  return (
    <div style={{ animation: 'fadeIn 0.4s ease' }}>

      {/* Page Hero */}
      <div className="page-hero">
        <h1 className="page-hero-title">Streaming Providers</h1>
        <p className="page-hero-sub">
          Discover and browse content from {streamingProviders.length}+ top platforms in one place
        </p>
        {/* Category tabs */}
        <div className="providers-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`provider-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {categoryLabels[tab]}
              <span style={{
                marginLeft: '6px', fontSize: '0.6rem', fontWeight: 700,
                padding: '1px 5px', borderRadius: '8px',
                background: activeTab === tab ? 'rgba(0,0,0,0.15)' : 'var(--bg-elevated)',
                color: activeTab === tab ? 'inherit' : 'var(--text-muted)',
              }}>
                {tab === 'all'
                  ? streamingProviders.length
                  : streamingProviders.filter(p => p.category === tab).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured horizontal chips */}
      <div className="featured-providers">
        <div className="featured-providers-title">Popular Platforms</div>
        <div className="featured-providers-row">
          {streamingProviders.map(p => (
            <button
              key={p.id}
              className={`featured-provider-chip ${activeTab === p.category ? 'active' : ''}`}
              onClick={() => navigate(`/browse?provider=${p.id}`)}
            >
              <span
                className="featured-provider-icon"
                style={{ background: p.color }}
              >
                {p.logo.length <= 3 ? p.logo[0] : '▶'}
              </span>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Count bar */}
      <div className="providers-count-bar">
        Showing <strong style={{ color: 'var(--text-primary)', marginInline: '3px' }}>{filtered.length}</strong>
        {activeTab !== 'all' ? ` ${categoryLabels[activeTab]}` : ''} providers
      </div>

      {/* Provider logo matrix (matches screenshot style) */}
      <div className="providers-logo-wall">
        {wallProviders.map(provider => (
          <button
            key={provider.key}
            className="provider-logo-tile"
            title={provider.name}
            onClick={() => navigate(`/browse?provider=${provider.id}`)}
            style={{ backgroundColor: provider.color }}
          >
            {provider.logo}
          </button>
        ))}
      </div>

      {/* Providers detail cards */}
      <div className="providers-grid">
        {filtered.map(provider => (
          <div
            key={provider.id}
            className="provider-card"
            onClick={() => navigate(`/browse?provider=${provider.id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && navigate(`/browse?provider=${provider.id}`)}
          >
            {/* Top accent */}
            <div
              className="provider-card-accent"
              style={{ background: provider.color }}
            />

            {/* Category badge */}
            <div style={{
              position: 'absolute', top: '14px', right: '14px',
              fontSize: '0.58rem', fontWeight: 700,
              padding: '2px 7px', borderRadius: '10px',
              background: provider.category === 'free'
                ? 'var(--green)' : provider.category === 'premium'
                ? 'var(--gold-dim)' : 'var(--bg-elevated)',
              color: provider.category === 'free'
                ? '#fff' : provider.category === 'premium'
                ? 'var(--gold)' : 'var(--text-muted)',
              border: provider.category === 'premium' ? '1px solid var(--gold)' : 'none',
              textTransform: 'uppercase', letterSpacing: '0.06em',
            }}>
              {provider.category}
            </div>

            {/* Logo */}
            <div
              className="provider-logo-wrap"
              style={{ background: provider.color }}
            >
              {provider.logo.length <= 3 ? (
                <span style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
                  {provider.logo}
                </span>
              ) : (
                <span style={{ fontSize: '1.4rem' }}>{provider.logo}</span>
              )}
            </div>

            {/* Info */}
            <div className="provider-name">{provider.name}</div>
            <div className="provider-desc">{provider.description}</div>

            {/* Footer */}
            <div className="provider-footer">
              <div className="provider-count">
                <span>{provider.count.toLocaleString()}</span> titles
              </div>
              <div className="provider-arrow">
                <ChevronRight size={13} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div style={{
        margin: '8px 24px 40px',
        padding: '24px',
        border: '1px dashed var(--border-medium)',
        borderRadius: '14px',
        background: 'var(--bg-secondary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
            🎬 All your streaming, in one place
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: '380px' }}>
            CineStream Pro aggregates content from all major platforms so you never need to switch apps.
          </div>
        </div>
        <button
          onClick={() => navigate('/browse')}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'var(--primary-blue)', color: 'var(--bg-primary)',
            border: 'none', borderRadius: '8px', padding: '10px 20px',
            fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          <Play size={14} fill="currentColor" />
          Browse All Content
          <ExternalLink size={13} />
        </button>
      </div>

    </div>
  );
}
