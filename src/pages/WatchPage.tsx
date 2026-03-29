// =============================================================================
// WATCH / STREAMING PAGE - CineHD.cc style embed player + info + sidebar
// =============================================================================

import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Play, ThumbsUp, Bookmark, Share2, Download,
  Star, Clock, Globe, Film,
  ArrowLeft, Tv2, ChevronRight, Info
} from 'lucide-react';
import { allMovies } from '../data/movies';

// ─── EPISODE SELECTOR ────────────────────────────────────────────────────────
function EpisodeList({ totalEps = 10, activeEp, onSelect }: {
  totalEps?: number;
  activeEp: number;
  onSelect: (ep: number) => void;
}) {
  const thumbs = [
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=160&h=90&fit=crop',
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=160&h=90&fit=crop',
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=160&h=90&fit=crop',
    'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=160&h=90&fit=crop',
  ];
  return (
    <div className="episode-list">
      {Array.from({ length: Math.min(totalEps, 12) }, (_, i) => i + 1).map(ep => (
        <div
          key={ep}
          className={`episode-item ${ep === activeEp ? 'active' : ''}`}
          onClick={() => onSelect(ep)}
        >
          <div className="episode-num">{ep}</div>
          <div className="episode-info">
            <div className="episode-title">Episode {ep}: Chapter {ep}</div>
            <div className="episode-duration">
              {ep === activeEp ? '▶ Playing' : '42 min · HD'}
            </div>
          </div>
          <img
            src={thumbs[ep % thumbs.length]}
            alt={`Ep ${ep}`}
            className="episode-thumb"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

// ─── RELATED ITEM ────────────────────────────────────────────────────────────
import { Movie } from '../types';

function RelatedItem({ movie }: { movie: Movie }) {
  const navigate = useNavigate();
  return (
    <div className="related-item" onClick={() => navigate(`/watch/${movie.id}`)}>
      <img
        src={movie.image}
        alt={movie.title}
        className="related-thumb"
        loading="lazy"
      />
      <div className="related-info">
        <div className="related-title">{movie.title}</div>
        <div className="related-meta">
          <span className="related-rating">
            <Star size={9} fill="currentColor" style={{ marginRight: 2, display: 'inline' }} />
            {movie.rating}
          </span>
          <span>· {movie.year}</span>
        </div>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: '2px' }}>
          {movie.genre} · {movie.type === 'series' ? 'Series' : 'Movie'}
        </div>
      </div>
      <Play size={10} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 4 }} />
    </div>
  );
}

// ─── WATCH PAGE ──────────────────────────────────────────────────────────────
export default function WatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeServer, setActiveServer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [activeEp, setActiveEp] = useState(1);
  const [activeSeason, setActiveSeason] = useState(1);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [activeQuality, setActiveQuality] = useState<'480p' | '720p' | '1080p' | '2160p'>('1080p');

  const movie = allMovies.find(m => m.id === Number(id)) || allMovies[0];
  const related = allMovies
    .filter(m => m.genre === movie.genre && m.id !== movie.id)
    .slice(0, 15);
  const isSeries = movie.type === 'series';
  const totalSeasons = movie.seasons || 1;
  const totalEps = movie.episodes || 10;
  const streamOptions = useMemo(() => {
    const links = movie.streamLinks || {};
    return (Object.keys(links) as Array<'480p' | '720p' | '1080p' | '2160p'>)
      .filter((q) => Boolean(links[q]))
      .map((q) => ({ quality: q, label: `Server ${q}`, url: links[q] }));
  }, [movie.streamLinks]);
  const downloadOptions = useMemo(() => {
    const links = movie.downloadLinks || {};
    return (Object.keys(links) as Array<'480p' | '720p' | '1080p' | '2160p'>)
      .filter((q) => Boolean(links[q]))
      .map((q) => ({ quality: q, url: links[q] }));
  }, [movie.downloadLinks]);
  const activeStreamUrl = movie.streamLinks?.[activeQuality] || streamOptions[0]?.url || 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0';

  return (
    <div
      className="watch-page"
      style={{
        backgroundImage: `linear-gradient(rgba(5,7,14,0.5), rgba(5,7,14,0.82)), url(${movie.posterLandscape || movie.image})`,
      }}
    >
      {/* Back bar */}
      <div className="watch-back-bar">
        <button className="watch-back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={15} />
          Back
        </button>
        <ChevronRight size={12} style={{ color: 'var(--text-muted)' }} />
        <span className="watch-back-title">{movie.title}</span>
      </div>

      {/* Main layout: player + sidebar */}
      <div className="watch-layout">

        {/* ── LEFT: Player + Info ── */}
        <div className="watch-main">

          {/* Video Player */}
          <div className="player-wrap">
            {isPlaying ? (
              <iframe
                className="player-embed"
                src={activeStreamUrl}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={movie.title}
              />
            ) : (
              <div className="player-placeholder">
                <img
                  src={movie.image}
                  alt={movie.title}
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover', opacity: 0.25,
                  }}
                />
                <div style={{ position: 'relative', textAlign: 'center' }}>
                  <div className="player-play-icon" onClick={() => setIsPlaying(true)}>
                    <Play size={32} fill="currentColor" />
                  </div>
                  <p className="player-title">{movie.title}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    Playing at {activeQuality}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Server Selection */}
          <div className="server-tabs-wrap">
            <div className="server-tabs-label">Choose Server</div>
            <div className="server-tabs">
              {streamOptions.map((s, i) => (
                <button
                  key={s.quality}
                  className={`server-tab ${i === activeServer ? 'active' : ''}`}
                  onClick={() => {
                    setActiveServer(i);
                    setActiveQuality(s.quality);
                    setIsPlaying(false);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Movie Info */}
          <div className="movie-info-wrap">
            <div className="movie-info-top">
              <img
                src={movie.image}
                alt={movie.title}
                className="movie-info-poster"
                loading="lazy"
              />
              <div className="movie-info-main">
                <div className="movie-info-type">
                  {isSeries ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Tv2 size={11} /> TV Series
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Film size={11} /> Movie
                    </span>
                  )}
                </div>
                <h1 className="movie-info-title">{movie.title}</h1>
                <div className="movie-info-meta">
                  <div className="movie-info-rating">
                    <Star size={12} fill="currentColor" />
                    {movie.rating}
                  </div>
                  <span style={{ color: 'var(--border-medium)' }}>·</span>
                  <span>{movie.year}</span>
                  <span style={{ color: 'var(--border-medium)' }}>·</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Clock size={11} /> {movie.duration}
                  </span>
                  <span style={{ color: 'var(--border-medium)' }}>·</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Globe size={11} /> {movie.language}
                  </span>
                  <span className="movie-info-badge">{(movie.badge || 'HD').toUpperCase()}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="movie-actions">
              <button
                className={`action-btn ${liked ? 'active' : ''}`}
                onClick={() => setLiked(l => !l)}
              >
                <ThumbsUp size={13} fill={liked ? 'currentColor' : 'none'} />
                {liked ? 'Liked' : 'Like'}
              </button>
              <button
                className={`action-btn ${bookmarked ? 'bookmarked' : ''}`}
                onClick={() => setBookmarked(b => !b)}
              >
                <Bookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} />
                {bookmarked ? 'Saved' : 'Watchlist'}
              </button>
              <button className="action-btn">
                <Share2 size={13} />
                Share
              </button>
              <button className="action-btn">
                <Download size={13} />
                Download {activeQuality}
              </button>
            </div>

            {/* Description */}
            <p className="movie-desc">
              {showFullDesc
                ? movie.description
                : `${movie.description?.substring(0, 180)}...`}
              <button
                onClick={() => setShowFullDesc(s => !s)}
                style={{
                  background: 'none', border: 'none', color: 'var(--primary-blue)',
                  cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, marginLeft: 6,
                }}
              >
                {showFullDesc ? 'Less' : 'More'}
              </button>
            </p>
          </div>

          <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
            <div className="server-tabs-label" style={{ marginBottom: '10px' }}>Download Links</div>
            <div className="server-tabs">
              {downloadOptions.map((option) => (
                <a
                  key={option.quality}
                  className="server-tab"
                  href={option.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  {option.quality}
                </a>
              ))}
            </div>
          </div>

          {/* Movie Details Grid */}
          <div className="movie-details-grid">
            <div className="detail-item">
              <div className="detail-label">Genre</div>
              <div className="detail-value">{movie.genre}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Director</div>
              <div className="detail-value">{movie.director || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Language</div>
              <div className="detail-value">{movie.language || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Country</div>
              <div className="detail-value">{movie.country || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Cast</div>
              <div className="detail-value">{movie.cast?.slice(0, 2).join(', ') || '—'}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Provider</div>
              <div className="detail-value">{movie.provider || '—'}</div>
            </div>
          </div>

          {/* Season + Episodes (series only) */}
          {isSeries && (
            <>
              <div className="season-wrap">
                <div className="season-label">Seasons</div>
                <div className="season-tabs">
                  {Array.from({ length: totalSeasons }, (_, i) => i + 1).map(s => (
                    <button
                      key={s}
                      className={`season-tab ${s === activeSeason ? 'active' : ''}`}
                      onClick={() => setActiveSeason(s)}
                    >
                      Season {s}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ borderBottom: '1px solid var(--border)', padding: '10px 20px 8px' }}>
                <div style={{
                  fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase',
                  letterSpacing: '0.1em', color: 'var(--text-muted)',
                }}>
                  Episodes · Season {activeSeason}
                </div>
              </div>
              <EpisodeList
                totalEps={totalEps}
                activeEp={activeEp}
                onSelect={setActiveEp}
              />
            </>
          )}

          {/* Info notice */}
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '8px',
            padding: '14px 20px', background: 'var(--bg-card)',
            borderTop: '1px solid var(--border)', fontSize: '0.72rem', color: 'var(--text-muted)',
          }}>
            <Info size={13} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              CineStream Pro aggregates streaming links from third-party providers.
              We do not host any video content directly.
            </span>
          </div>
        </div>

        {/* ── RIGHT: Related Content ── */}
        <div className="watch-sidebar">
          <div className="watch-sidebar-header">
            More like this
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 400, marginLeft: 6 }}>
              {movie.genre}
            </span>
          </div>
          <div className="related-list">
            {related.map(m => (
              <RelatedItem key={m.id} movie={m as any} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
