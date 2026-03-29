import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Info, Star, Clock } from 'lucide-react';
import { heroMovies } from '../data/movies';

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(i => (i + 1) % heroMovies.length);
        setIsAnimating(false);
      }, 300);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const movie = heroMovies[currentIndex];

  const handleChange = (idx: number) => {
    if (idx === currentIndex) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(idx);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section className="hero-section">
      {/* Backdrop */}
      <img
        key={currentIndex}
        src={(movie as any).backdropImage}
        alt={movie.title}
        className="hero-backdrop"
        style={{
          opacity: isAnimating ? 0 : 1,
          transition: 'opacity 0.6s ease',
        }}
      />
      <div className="hero-gradient" />

      {/* Content */}
      <div
        className="hero-content"
        style={{
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'translateY(10px)' : 'translateY(0)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
        }}
      >
        {/* Badges */}
        <div className="hero-badges">
          <span className="hero-badge new">
            {movie.badge?.toUpperCase() || 'HD'}
          </span>
          <span className="hero-badge hd">
            {movie.type === 'series' ? `${movie.seasons}S · ${movie.episodes}E` : movie.duration}
          </span>
          <span className="hero-badge provider">{movie.provider}</span>
        </div>

        {/* Title */}
        <h1 className="hero-title">{movie.title}</h1>

        {/* Meta */}
        <div className="hero-meta">
          <div className="hero-rating">
            <Star size={14} fill="currentColor" />
            {movie.rating}
          </div>
          <div className="hero-meta-dot" />
          <span>{movie.year}</span>
          <div className="hero-meta-dot" />
          <span>{movie.genre}</span>
          <div className="hero-meta-dot" />
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> {movie.duration}
          </span>
        </div>

        {/* Description */}
        <p className="hero-desc">{movie.description}</p>

        {/* CTAs */}
        <div className="hero-actions">
          <button
            className="btn-play"
            onClick={() => navigate(`/watch/${movie.id}`)}
          >
            <Play size={18} fill="currentColor" />
            Watch Now
          </button>
          <button
            className="btn-info"
            onClick={() => navigate(`/watch/${movie.id}`)}
          >
            <Info size={16} />
            More Info
          </button>
        </div>
      </div>

      {/* Side Thumbnails */}
      <div className="hero-thumbnails">
        {heroMovies.map((m, i) => (
          <div
            key={m.id}
            className={`hero-thumb ${i === currentIndex ? 'active' : ''}`}
            onClick={() => handleChange(i)}
          >
            <img src={m.image} alt={m.title} loading="lazy" />
          </div>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="hero-indicators">
        {heroMovies.map((_, i) => (
          <div
            key={i}
            className={`hero-dot ${i === currentIndex ? 'active' : ''}`}
            onClick={() => handleChange(i)}
          />
        ))}
      </div>
    </section>
  );
}
