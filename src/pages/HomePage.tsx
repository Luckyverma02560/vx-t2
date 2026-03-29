// =============================================================================
// HOMEPAGE - Matches CineHD.cc design with hero slideshow + carousels
// =============================================================================

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Info, Star, Clock, ChevronRight, ChevronLeft, Film, Tv2, Users, TrendingUp } from 'lucide-react';
import { heroMovies, genres } from '../data/movies';
import { Movie } from '../types';

// ─── HERO BANNER ────────────────────────────────────────────────────────────
function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number) => {
    if (idx === current) return;
    setFading(true);
    setTimeout(() => { setCurrent(idx); setFading(false); }, 280);
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrent(i => (i + 1) % heroMovies.length);
        setFading(false);
      }, 280);
    }, 6500);
  };

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const movie = heroMovies[current];

  return (
    <section className="hero-section">
      {/* Backdrop */}
      <img
        key={movie.id}
        src={(movie as any).backdropImage || movie.image}
        alt={movie.title}
        className="hero-backdrop"
        style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.5s ease' }}
      />
      <div className="hero-gradient" />

      {/* Content Left */}
      <div
        className="hero-content"
        style={{ opacity: fading ? 0 : 1, transform: fading ? 'translateY(8px)' : 'translateY(0)', transition: 'opacity 0.45s ease, transform 0.45s ease' }}
      >
        {/* Type pill */}
        <div className="hero-type-badge">
          <div className="hero-type-dot" />
          {movie.type === 'series' ? 'TV Series' : 'Movie'}
        </div>

        {/* Title */}
        <h1 className="hero-title">{movie.title}</h1>

        {/* Meta row */}
        <div className="hero-meta">
          <div className="hero-rating">
            <Star size={13} fill="currentColor" />
            {movie.rating}
          </div>
          <div className="hero-meta-sep" />
          <span className="hero-meta-item">{movie.year}</span>
          <div className="hero-meta-sep" />
          <span className="hero-meta-item">{movie.genre}</span>
          <div className="hero-meta-sep" />
          <span className="hero-meta-item" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Clock size={11} /> {movie.duration}
          </span>
          <span className="hero-badge-inline hd">HD</span>
          {(movie as any).badge === 'new' && <span className="hero-badge-inline new">NEW</span>}
          <span className="hero-badge-inline provider">{movie.provider}</span>
        </div>

        {/* Description */}
        <p className="hero-desc">{movie.description}</p>

        {/* CTA Buttons */}
        <div className="hero-actions">
          <button className="btn-play" onClick={() => navigate(`/watch/${movie.id}`)}>
            <Play size={16} fill="currentColor" />
            Watch Now
          </button>
          <button className="btn-info" onClick={() => navigate(`/watch/${movie.id}`)}>
            <Info size={15} />
            More Info
          </button>
        </div>
      </div>

      {/* Right Thumbnail Strip */}
      <div className="hero-thumbnails">
        {heroMovies.map((m, i) => (
          <div
            key={m.id}
            className={`hero-thumb ${i === current ? 'active' : ''}`}
            onClick={() => { goTo(i); resetTimer(); }}
          >
            <img src={m.image} alt={m.title} loading="lazy" />
            <div className="hero-thumb-gradient" />
            <div className="hero-thumb-info">
              <div className="hero-thumb-title">{m.title}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="hero-dots">
        {heroMovies.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => { goTo(i); resetTimer(); }}
          />
        ))}
      </div>
    </section>
  );
}

// ─── STATS BAR ──────────────────────────────────────────────────────────────
function StatsBanner() {
  const stats = [
    { value: '50K+', label: 'Titles', icon: Film },
    { value: '200M+', label: 'Users', icon: Users },
    { value: '4K UHD', label: 'Quality', icon: Tv2 },
    { value: '180+', label: 'Countries', icon: TrendingUp },
  ];
  return (
    <div className="stats-bar">
      {stats.map(s => (
        <div key={s.label} className="stat-item">
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── FEATURED WIDE BANNER ───────────────────────────────────────────────────
function FeaturedBanner() {
  const navigate = useNavigate();
  return (
    <div
      className="featured-banner"
      onClick={() => navigate('/watch/3')}
    >
      <img
        src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=380&fit=crop"
        alt="Featured"
        loading="lazy"
      />
      <div className="featured-gradient" />
      <div className="featured-content">
        <div className="featured-label">🔥 Featured This Week</div>
        <h2 className="featured-title">Project Hail Mary</h2>
        <p className="featured-sub">Stream Now in 4K Ultra HD · Sci-Fi · 2026</p>
        <button className="featured-cta">
          <Play size={12} fill="currentColor" />
          Watch Now
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
}

// ─── GENRE PILLS ────────────────────────────────────────────────────────────
function GenrePills() {
  const navigate = useNavigate();
  const [active, setActive] = useState('All');
  const pills = ['All', 'Trending', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'New'];

  const handlePill = (p: string) => {
    setActive(p);
    if (p !== 'All') navigate(`/browse?genre=${p.toLowerCase()}`);
  };

  return (
    <div className="genre-pills" style={{ padding: '14px 20px 4px' }}>
      {pills.map(p => (
        <button
          key={p}
          className={`genre-pill ${active === p ? 'active' : ''}`}
          onClick={() => handlePill(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

// ─── MOVIE POSTER CARD ──────────────────────────────────────────────────────
function PosterCard({ movie }: { movie: Movie }) {
  const navigate = useNavigate();
  const badgeClass = movie.badge === 'new' ? 'new' : movie.badge === 'top' ? 'top' : movie.badge === '4k' ? 'uhd' : 'hd';

  return (
    <div className="poster-card" onClick={() => navigate(`/watch/${movie.id}`)}>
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
        </div>
      </div>
    </div>
  );
}

// ─── CONTENT ROW / CAROUSEL ─────────────────────────────────────────────────
function ContentRow({ genre }: { genre: { id: string; name: string; icon: string; movies: Movie[] } }) {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const amount = trackRef.current.offsetWidth * 0.75;
    trackRef.current.scrollBy({ left: dir === 'next' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <div className="content-row">
      <div className="content-row-header">
        <div className="content-row-title">
          <div
            className="content-row-title-icon"
            style={{ background: 'var(--bg-elevated)', fontSize: '0.9rem' }}
          >
            {genre.icon}
          </div>
          {genre.name}
        </div>
        <button
          className="content-row-see-all"
          onClick={() => navigate(`/browse?genre=${genre.id}`)}
        >
          See All <ChevronRight size={13} />
        </button>
      </div>
      <div className="carousel-wrap">
        <button className="carousel-btn prev" onClick={() => scroll('prev')} aria-label="Previous">
          <ChevronLeft size={18} />
        </button>
        <div className="carousel-track" ref={trackRef}>
          {genre.movies.map(movie => (
            <PosterCard key={movie.id} movie={movie} />
          ))}
        </div>
        <button className="carousel-btn next" onClick={() => scroll('next')} aria-label="Next">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={{ animation: 'fadeIn 0.4s ease' }}>
      <HeroBanner />
      <StatsBanner />
      <FeaturedBanner />
      <GenrePills />
      {genres.map(genre => (
        <ContentRow key={genre.id} genre={genre} />
      ))}
      <div style={{ height: '32px' }} />
    </div>
  );
}
