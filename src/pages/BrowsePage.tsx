// =============================================================================
// BROWSE / SEARCH PAGE - CineHD.cc style search + filter + grid
// =============================================================================

import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Grid3X3, List, Star, X, SlidersHorizontal, ChevronRight, Play, Filter } from 'lucide-react';
import { allMovies } from '../data/movies';
import { Movie } from '../types';

// ─── POSTER CARD (Grid) ──────────────────────────────────────────────────────
function GridCard({ movie }: { movie: Movie }) {
  const navigate = useNavigate();
  const badgeClass = movie.badge === 'new' ? 'new' : movie.badge === 'top' ? 'top' : movie.badge === '4k' ? 'uhd' : 'hd';
  return (
    <div className="poster-card" style={{ width: '100%' }} onClick={() => navigate(`/watch/${movie.id}`)}>
      <div className="poster-img-wrap">
        <img src={movie.image} alt={movie.title} className="poster-img" loading="lazy" />
        {movie.badge && (
          <span className={`poster-badge ${badgeClass}`}>{movie.badge.toUpperCase()}</span>
        )}
        <div className="poster-overlay">
          <div className="poster-play">
            <Play size={13} fill="currentColor" />
          </div>
          <div className="poster-overlay-title">{movie.title}</div>
          <div className="poster-overlay-meta">
            <span className="poster-overlay-rating">
              <Star size={9} fill="currentColor" />{movie.rating}
            </span>
            <span>· {movie.year}</span>
          </div>
        </div>
      </div>
      <div className="poster-info">
        <div className="poster-title">{movie.title}</div>
        <div className="poster-meta-row">
          <span className="poster-rating-mini"><Star size={9} fill="currentColor" />{movie.rating}</span>
          <span>·</span><span>{movie.year}</span>
          <span>·</span>
          <span style={{ fontSize: '0.6rem' }}>{movie.type === 'series' ? 'Series' : 'Movie'}</span>
        </div>
      </div>
    </div>
  );
}

// ─── LIST CARD ───────────────────────────────────────────────────────────────
function ListCard({ movie }: { movie: Movie }) {
  const navigate = useNavigate();
  return (
    <div className="movie-list-item" onClick={() => navigate(`/watch/${movie.id}`)}>
      <img src={movie.image} alt={movie.title} className="list-item-thumb" loading="lazy" />
      <div className="list-item-info">
        <div className="list-item-title">{movie.title}</div>
        <div className="list-item-meta">
          <span className="list-item-rating"><Star size={10} fill="currentColor" /> {movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.genre}</span>
          <span>{movie.duration}</span>
          <span style={{ textTransform: 'capitalize' }}>{movie.type}</span>
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '5px', lineHeight: 1.5 }}>
          {movie.description?.substring(0, 110)}...
        </div>
      </div>
      <div style={{
        padding: '5px 10px', background: 'var(--bg-surface)', borderRadius: '6px',
        fontSize: '0.65rem', fontWeight: 700, flexShrink: 0, alignSelf: 'flex-start',
        color: movie.badge === 'new' ? 'var(--accent-red)' : movie.badge === '4k' ? 'var(--purple)' : 'var(--primary-blue)',
        border: '1px solid var(--border)',
      }}>
        {(movie.badge || 'HD').toUpperCase()}
      </div>
    </div>
  );
}

// ─── BROWSE PAGE ─────────────────────────────────────────────────────────────
export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(24);

  const [filters, setFilters] = useState({
    type: searchParams.get('type') || 'all',
    genre: searchParams.get('genre') || 'all',
    provider: searchParams.get('provider') || 'all',
    country: 'all',
    quality: 'all',
    year: 'all',
    language: 'all',
    rating: 'all',
    popularity: 'all',
    sort: 'trending',
  });

  const [localQuery, setLocalQuery] = useState(searchParams.get('q') || '');
  const genreAliases: Record<string, string> = {
    scifi: 'Sci-Fi',
  };

  const updateFilter = (key: string, val: string) => {
    setFilters(prev => ({ ...prev, [key]: val }));
    setVisibleCount(24);
  };

  const handleSearch = (q: string) => {
    setLocalQuery(q);
    const params = new URLSearchParams(searchParams);
    if (q.trim()) params.set('q', q.trim());
    else params.delete('q');
    setSearchParams(params);
    setVisibleCount(24);
  };

  const clearSearch = () => {
    setLocalQuery('');
    const params = new URLSearchParams(searchParams);
    params.delete('q');
    setSearchParams(params);
    setVisibleCount(24);
  };

  const query = searchParams.get('q') || '';

  const filtered = useMemo(() => {
    let result = [...allMovies];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.director?.toLowerCase().includes(q)
      );
    }
    if (filters.type !== 'all') result = result.filter(m => m.type === filters.type);
    if (filters.genre !== 'all') {
      const activeGenre = genreAliases[filters.genre.toLowerCase()] || filters.genre;
      if (['trending', 'new', 'toprated'].includes(filters.genre.toLowerCase())) {
        if (filters.genre.toLowerCase() === 'new') result = result.filter(m => m.year === '2025');
        if (filters.genre.toLowerCase() === 'toprated') result = result.filter(m => m.rating >= 8.5);
      } else {
        result = result.filter(m => m.genre.toLowerCase() === activeGenre.toLowerCase());
      }
    }
    if (filters.provider !== 'all') result = result.filter(m => m.provider?.toLowerCase() === filters.provider.toLowerCase());
    if (filters.country !== 'all') result = result.filter(m => m.country === filters.country);
    if (filters.quality !== 'all') result = result.filter(m => m.streamLinks?.[filters.quality as '480p' | '720p' | '1080p' | '2160p']);
    if (filters.year !== 'all') result = result.filter(m => m.year === filters.year);
    if (filters.language !== 'all') result = result.filter(m => m.language === filters.language);
    if (filters.rating !== 'all') {
      const min = parseFloat(filters.rating);
      result = result.filter(m => m.rating >= min);
    }
    if (filters.popularity !== 'all') {
      const min = parseInt(filters.popularity, 10);
      result = result.filter(m => m.popularity >= min);
    }
    switch (filters.sort) {
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'popularity': result.sort((a, b) => b.popularity - a.popularity); break;
      case 'year': result.sort((a, b) => b.year.localeCompare(a.year)); break;
      case 'title': result.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }
    return result;
  }, [query, filters]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const genreOptions = ['all', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Thriller'];
  const yearOptions = ['all', '2025', '2024', '2023'];
  const ratingOptions = ['all', '9', '8', '7'];
  const providerOptions = ['all', ...Array.from(new Set(allMovies.map(m => m.provider).filter(Boolean)))];
  const countryOptions = ['all', ...Array.from(new Set(allMovies.map(m => m.country).filter(Boolean)))];
  const qualityOptions = ['all', '480p', '720p', '1080p', '2160p'];
  const popularityOptions = ['all', '500', '1000', '2000'];
  const resetAllFilters = () => {
    setFilters({
      type: 'all',
      genre: 'all',
      provider: 'all',
      country: 'all',
      quality: 'all',
      year: 'all',
      language: 'all',
      rating: 'all',
      popularity: 'all',
      sort: 'trending',
    });
    clearSearch();
  };

  // Page heading text
  const getHeading = () => {
    if (query) return `Search: "${query}"`;
    if (filters.genre !== 'all') return filters.genre;
    if (filters.type === 'movie') return 'Movies';
    if (filters.type === 'series') return 'TV Series';
    return 'Browse All';
  };

  return (
    <div style={{ animation: 'fadeIn 0.4s ease', minHeight: 'calc(100vh - var(--header-height))' }}>

      {/* Page Header */}
      <div className="page-hero" style={{ paddingBottom: '0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
          <h1 className="page-hero-title" style={{ marginBottom: 0 }}>{getHeading()}</h1>
          <button
            onClick={() => setShowFilters(f => !f)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '7px 14px', borderRadius: '8px',
              background: showFilters ? 'var(--primary-blue-dim)' : 'var(--bg-card)',
              border: `1px solid ${showFilters ? 'var(--primary-blue)' : 'var(--border)'}`,
              color: showFilters ? 'var(--primary-blue)' : 'var(--text-secondary)',
              cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, transition: 'all 0.2s',
            }}
          >
            <Filter size={14} />
            Filters
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="browse-search-bar">
        <div className="browse-search-wrap">
          <Search size={16} className="browse-search-icon" />
          <input
            type="text"
            className="browse-search-input"
            placeholder="Search movies, series, genres, directors..."
            value={localQuery}
            onChange={e => handleSearch(e.target.value)}
          />
          {localQuery && (
            <button className="browse-search-clear" onClick={clearSearch}>
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      <div className="filters-toolbar">
        <span className="filters-toolbar-title">Trending Movies Filters</span>
        <button className="filters-toolbar-btn" onClick={resetAllFilters}>Reset Filters</button>
      </div>

      {/* Filters Row */}
      <div className="filters-bar">
        {showFilters && (
          <>
          <SlidersHorizontal size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />

          <select className="filter-select" value={filters.type} onChange={e => updateFilter('type', e.target.value)}>
            <option value="all">All Types</option>
            <option value="movie">Movies</option>
            <option value="series">TV Series</option>
          </select>

          <select className="filter-select" value={filters.genre} onChange={e => updateFilter('genre', e.target.value)}>
            <option value="all">All Genres</option>
            {genreOptions.slice(1).map(g => <option key={g} value={g}>{g}</option>)}
          </select>

          <select className="filter-select" value={filters.provider} onChange={e => updateFilter('provider', e.target.value)}>
            <option value="all">All Providers</option>
            {providerOptions.slice(1).map((p) => <option key={p} value={p}>{p}</option>)}
          </select>

          <select className="filter-select" value={filters.country} onChange={e => updateFilter('country', e.target.value)}>
            <option value="all">All Countries</option>
            {countryOptions.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select className="filter-select" value={filters.year} onChange={e => updateFilter('year', e.target.value)}>
            <option value="all">All Years</option>
            {yearOptions.slice(1).map(y => <option key={y} value={y}>{y}</option>)}
          </select>

          <select className="filter-select" value={filters.quality} onChange={e => updateFilter('quality', e.target.value)}>
            <option value="all">All Qualities</option>
            {qualityOptions.slice(1).map(q => <option key={q} value={q}>{q}</option>)}
          </select>

          <select className="filter-select" value={filters.rating} onChange={e => updateFilter('rating', e.target.value)}>
            <option value="all">Any Rating</option>
            {ratingOptions.slice(1).map(r => <option key={r} value={r}>{r}+ Stars</option>)}
          </select>

          <select className="filter-select" value={filters.popularity} onChange={e => updateFilter('popularity', e.target.value)}>
            <option value="all">Any Popularity</option>
            {popularityOptions.slice(1).map(p => <option key={p} value={p}>{p}+</option>)}
          </select>

          <select className="filter-select" value={filters.sort} onChange={e => updateFilter('sort', e.target.value)}>
            <option value="trending">Trending</option>
            <option value="rating">Top Rated</option>
            <option value="popularity">Most Popular</option>
            <option value="year">Newest</option>
            <option value="title">A–Z</option>
          </select>
          </>
        )}
      </div>

      {/* Type Quick Pills */}
      {!showFilters && (
        <div className="filters-bar" style={{ paddingTop: '12px' }}>
          {['all', 'movie', 'series'].map(t => (
            <button
              key={t}
              className="genre-pill"
              style={{
                background: filters.type === t ? 'var(--primary-blue)' : 'var(--bg-card)',
                color: filters.type === t ? 'var(--bg-primary)' : 'var(--text-secondary)',
                borderColor: filters.type === t ? 'transparent' : 'var(--border)',
              }}
              onClick={() => updateFilter('type', t)}
            >
              {t === 'all' ? 'All' : t === 'movie' ? 'Movies' : 'TV Series'}
            </button>
          ))}
          <div style={{ width: '1px', height: '20px', background: 'var(--border)', flexShrink: 0 }} />
          {genreOptions.slice(1).map(g => (
            <button
              key={g}
              className="genre-pill"
              style={{
                background: filters.genre === g ? 'var(--bg-elevated)' : 'var(--bg-card)',
                color: filters.genre === g ? 'var(--text-primary)' : 'var(--text-muted)',
                borderColor: filters.genre === g ? 'var(--border-medium)' : 'var(--border)',
              }}
              onClick={() => updateFilter('genre', filters.genre === g ? 'all' : g)}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      {/* Results Bar */}
      <div className="results-bar">
        <span className="results-count">
          <span>{filtered.length}</span> {filtered.length === 1 ? 'result' : 'results'}
          {query && ` for "${query}"`}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            className={`filter-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')} title="Grid view"
          >
            <Grid3X3 size={14} />
          </button>
          <button
            className={`filter-view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')} title="List view"
          >
            <List size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🎬</div>
          <div className="no-results-title">No results found</div>
          <div className="no-results-sub">
            Try adjusting your filters or search for something else
          </div>
          <button
            onClick={resetAllFilters}
            style={{
              marginTop: '12px', padding: '8px 18px',
              background: 'var(--primary-blue)', color: 'var(--bg-primary)',
              border: 'none', borderRadius: '7px', fontSize: '0.78rem',
              fontWeight: 700, cursor: 'pointer',
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="browse-grid">
          {visible.map(movie => <GridCard key={movie.id} movie={movie} />)}
        </div>
      ) : (
        <div className="browse-list">
          {visible.map(movie => <ListCard key={movie.id} movie={movie} />)}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <button className="load-more-btn" onClick={() => setVisibleCount(c => c + 24)}>
          Load more
          <ChevronRight size={14} />
          <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
            ({filtered.length - visibleCount} remaining)
          </span>
        </button>
      )}
    </div>
  );
}
