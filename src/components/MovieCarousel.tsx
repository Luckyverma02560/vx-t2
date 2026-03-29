import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, Star } from 'lucide-react';
import { Movie, Genre } from '../types';

interface MovieCarouselProps {
  genre: Genre;
}

function PosterCard({ movie }: { movie: Movie }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [inList, setInList] = useState(false);

  const getBadgeClass = (badge?: string) => {
    switch (badge) {
      case 'new': return 'new';
      case 'top': return 'top';
      case '4k': return '4k';
      case 'hdr': return 'hdr';
      default: return 'hd';
    }
  };

  return (
    <div className="poster-card" onClick={() => navigate(`/watch/${movie.id}`)}>
      <div className="poster-image-wrap">
        <img
          src={movie.image}
          alt={movie.title}
          className="poster-image"
          loading="lazy"
        />
        {movie.badge && (
          <span className={`poster-badge ${getBadgeClass(movie.badge)}`}>
            {movie.badge.toUpperCase()}
          </span>
        )}

        {/* Overlay on hover */}
        <div className="poster-overlay">
          <div className="poster-play-btn">
            <Play size={18} fill="currentColor" />
          </div>
          <div className="poster-overlay-title">{movie.title}</div>
          <div className="poster-overlay-meta">
            <span className="poster-overlay-rating">
              <Star size={10} fill="currentColor" />
              {movie.rating}
            </span>
            <span>·</span>
            <span>{movie.year}</span>
          </div>
          <div className="poster-actions" onClick={e => e.stopPropagation()}>
            <button
              className="poster-action-btn"
              onClick={() => setInList(!inList)}
              title="Add to list"
              style={{ color: inList ? 'var(--primary-blue)' : 'white' }}
            >
              <Plus size={12} />
            </button>
            <button
              className="poster-action-btn"
              onClick={() => setLiked(!liked)}
              title="Like"
              style={{ color: liked ? 'var(--accent-red)' : 'white' }}
            >
              <ThumbsUp size={11} />
            </button>
          </div>
        </div>
      </div>

      <div className="poster-info">
        <div className="poster-title">{movie.title}</div>
        <div className="poster-meta-row">
          <span className="poster-rating-mini">
            <Star size={10} fill="currentColor" />
            {movie.rating}
          </span>
          <span>·</span>
          <span>{movie.year}</span>
          <span>·</span>
          <span style={{ fontSize: '0.63rem' }}>{movie.type === 'series' ? 'Series' : 'Movie'}</span>
        </div>
      </div>
    </div>
  );
}

export default function MovieCarousel({ genre }: MovieCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 540;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  return (
    <div className="content-section">
      <div className="section-header">
        <div className="section-title">
          <span className="section-title-icon">{genre.icon}</span>
          {genre.name}
        </div>
        <button
          className="section-view-all"
          onClick={() => navigate(`/browse?genre=${genre.id}`)}
        >
          View All <ChevronRight size={14} />
        </button>
      </div>

      <div className="carousel-wrap">
        {canScrollLeft && (
          <button className="carousel-nav prev" onClick={() => scroll('left')}>
            <ChevronLeft size={18} />
          </button>
        )}
        {canScrollRight && (
          <button className="carousel-nav next" onClick={() => scroll('right')}>
            <ChevronRight size={18} />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '8px',
            scrollbarWidth: 'none',
            paddingTop: '4px',
          }}
        >
          <style>{`div::-webkit-scrollbar { display: none; }`}</style>
          {genre.movies.map(movie => (
            <PosterCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
